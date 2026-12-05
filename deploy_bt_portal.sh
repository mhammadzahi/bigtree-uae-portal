#!/usr/bin/env bash
#
# BigTree UAE portal: install or update on Ubuntu 24.04.
#
#   sudo bash deploy_bt_portal.sh            First install. Safe to re-run: every step is idempotent.
#   sudo bash deploy_bt_portal.sh --update   Pull, build, migrate and restart, with automatic rollback.
#
# Install sets up: Node.js 24 (private copy, does not touch any system Node), a
# dedicated system user, a GitHub deploy key, the MariaDB database and user, the
# production environment file, a systemd service, an Nginx site and a Let's
# Encrypt certificate with automatic renewal.
#
# Every deploy builds a new release next to the running one and only switches
# when the build and migrations succeed, so a failed update never takes the
# site down. The last releases are kept for manual rollback.
#
# The script only creates its own files. It never edits other Nginx sites,
# other databases or users, the firewall or DNS.

set -Eeuo pipefail

# ---------------------------------------------------------------- Settings ---

APP=bigtree-portal
APP_USER=bigtree
DOMAIN=bigtree.ae
WWW_DOMAIN=www.bigtree.ae
REPO_URL=git@github.com:mhammadzahi/bigtree-uae-portal.git
BRANCH=main
PORT=3000                              # The app listens on 127.0.0.1 only; Nginx is the public entry.
CERTBOT_EMAIL=info@bigtree-group.com   # Let's Encrypt expiry notices.
DB_NAME=bigtree_portal
DB_USER=bigtree
KEEP_RELEASES=5

BASE=/opt/$APP
REPO=$BASE/repo
RELEASES=$BASE/releases
CURRENT=$BASE/current
NODE_DIR=$BASE/node
ENV_FILE=/etc/$APP/env
UNIT=/etc/systemd/system/$APP.service
NGINX_SITE=/etc/nginx/sites-available/$APP.conf
NGINX_LINK=/etc/nginx/sites-enabled/$APP.conf
ACME_ROOT=/var/www/$APP-acme
CERT_DIR=/etc/letsencrypt/live/$DOMAIN
RENEW_HOOK=/etc/letsencrypt/renewal-hooks/deploy/$APP-reload-nginx.sh
RENEW_UNIT=/etc/systemd/system/$APP-certbot-renew

# Ubuntu's certbot is built for the system Python 3.12. Calling it through
# python3.12 explicitly keeps it working when /usr/bin/python3 points at another
# version (for example 3.11 from the deadsnakes PPA), without changing that link.
if [[ -x /usr/bin/python3.12 ]]; then
  CERTBOT=(/usr/bin/python3.12 /usr/bin/certbot)
else
  CERTBOT=(certbot)
fi

# GitHub's published SSH host key fingerprint (docs.github.com, "GitHub's SSH key fingerprints").
GITHUB_ED25519_FP="SHA256:+DiY3wvvV6TuJJhbpZisF/zLDA0zPMSvHdkr4UvCOqU"

# ----------------------------------------------------------------- Helpers ---

log() { printf '\n\033[1;35m==>\033[0m %s\n' "$*"; }
warn() { printf '\033[1;33mWarning:\033[0m %s\n' "$*" >&2; }
die() { printf '\033[1;31mError:\033[0m %s\n' "$*" >&2; exit 1; }

usage() {
  sed -n '3,6p' "$SCRIPT" | sed 's/^# \{0,1\}//'
  exit 0
}

# Runs a command as the app user with a clean environment: the production
# variables from the env file plus the private Node.js on PATH.
run_app() {
  local vars=()
  if [[ -r $ENV_FILE ]]; then
    mapfile -t vars < <(grep -E '^[A-Za-z_][A-Za-z0-9_]*=' "$ENV_FILE")
  fi
  runuser -u "$APP_USER" -- env -i HOME="$BASE" LANG=C.UTF-8 \
    PATH="$NODE_DIR/bin:/usr/local/bin:/usr/bin:/bin" "${vars[@]}" "$@"
}

# Name of the process listening on a TCP port, or nothing.
port_owner() {
  ss -Htlnp "sport = :$1" 2>/dev/null | grep -o 'users:(("[^"]*' | head -n1 | cut -d'"' -f2 || true
}

sql() { mysql --protocol=socket -u root -N "$@"; }

# ---------------------------------------------------------------- Preflight ---

preflight() {
  [[ $EUID -eq 0 ]] || die "Run as root: sudo bash $0 ${MODE_FLAG:-}"

  # shellcheck disable=SC1091
  . /etc/os-release
  [[ ${ID:-} == ubuntu && ${VERSION_ID:-} == 24.04 ]] ||
    warn "Written for Ubuntu 24.04; this is ${PRETTY_NAME:-unknown}. Continuing."

  # Another web server (Apache, Caddy, ...) on 80/443 would block Nginx. Never stop it for you.
  local p owner
  for p in 80 443; do
    owner=$(port_owner "$p")
    [[ -z $owner || $owner == nginx ]] ||
      die "Port $p is used by '$owner'. Nginx needs ports 80 and 443; resolve this manually first."
  done

  owner=$(port_owner "$PORT")
  if [[ -n $owner ]] && ! systemctl is-active --quiet "$APP"; then
    die "Port $PORT is already used by '$owner'. Change PORT at the top of this script."
  fi

  # Refuse to fight another Nginx site for the same domain.
  if [[ -d /etc/nginx ]]; then
    local clash
    clash=$(grep -RlsE "server_name[^;]*[[:space:]](www\.)?${DOMAIN//./\\.}[[:space:];]" \
      /etc/nginx/sites-enabled /etc/nginx/conf.d 2>/dev/null |
      xargs -r readlink -f | grep -vxF "$(readlink -f "$NGINX_SITE" 2>/dev/null || echo none)" || true)
    [[ -z $clash ]] || die "Another Nginx config already serves $DOMAIN: $clash"
  fi

  # next build needs roughly 2 GB of memory.
  local mem_mb
  mem_mb=$(awk '/MemTotal|SwapTotal/ {s += $2} END {print int(s / 1024)}' /proc/meminfo)
  ((mem_mb >= 1900)) ||
    warn "RAM plus swap is ${mem_mb} MB. The build may run out of memory; add swap if it fails."
}

# ----------------------------------------------------------------- Install ---

install_packages() {
  log "Installing system packages"
  export DEBIAN_FRONTEND=noninteractive
  apt-get update -q
  apt-get install -yq git curl ca-certificates xz-utils openssl nginx certbot

  # DATABASE DISABLED for now: re-enable these lines when the database is set up.
  # # Use an existing MySQL or MariaDB server if there is one; install MariaDB otherwise.
  # if command -v mariadbd >/dev/null || command -v mysqld >/dev/null; then
  #   log "Using the existing database server"
  # else
  #   apt-get install -yq mariadb-server
  # fi
  systemctl enable --now nginx >/dev/null
  # systemctl enable --now mariadb >/dev/null 2>&1 || systemctl enable --now mysql >/dev/null
}

install_node() {
  if [[ -x $NODE_DIR/bin/node ]] && [[ $("$NODE_DIR/bin/node" --version) == v24.* ]]; then
    return
  fi
  log "Installing Node.js 24 into $NODE_DIR"
  local arch base sums file tmp
  case $(uname -m) in
    x86_64) arch=x64 ;;
    aarch64) arch=arm64 ;;
    *) die "Unsupported CPU architecture $(uname -m)" ;;
  esac
  base=https://nodejs.org/dist/latest-v24.x
  sums=$(curl -fsSL "$base/SHASUMS256.txt")
  file=$(grep -oE "node-v24\.[0-9]+\.[0-9]+-linux-$arch\.tar\.xz" <<<"$sums" | head -n1)
  [[ -n $file ]] || die "Could not find a Node.js 24 download for linux-$arch"
  tmp=$(mktemp -d)
  curl -fsSL -o "$tmp/$file" "$base/$file"
  (cd "$tmp" && grep "  $file\$" <<<"$sums" | sha256sum -c --quiet -) || die "Node.js checksum mismatch"
  rm -rf "$NODE_DIR"
  mkdir -p "$NODE_DIR"
  tar -xJf "$tmp/$file" -C "$NODE_DIR" --strip-components=1
  rm -rf "$tmp"
  chown -R root:root "$NODE_DIR"
}

create_user() {
  if ! id -u "$APP_USER" >/dev/null 2>&1; then
    log "Creating system user $APP_USER"
    useradd --system --home-dir "$BASE" --shell /usr/sbin/nologin "$APP_USER"
  fi
  mkdir -p "$BASE" "$RELEASES"
  chown "$APP_USER:$APP_USER" "$BASE" "$RELEASES"
}

# Read-only GitHub access with a deploy key that belongs to this server only.
setup_git_access() {
  [[ $REPO_URL == git@github.com:* ]] || return 0
  local ssh_dir=$BASE/.ssh key=$BASE/.ssh/id_ed25519
  if [[ ! -f $key ]]; then
    log "Creating a deploy key for GitHub"
    install -d -m 700 -o "$APP_USER" -g "$APP_USER" "$ssh_dir"
    runuser -u "$APP_USER" -- ssh-keygen -q -t ed25519 -N "" -C "$APP@$(hostname)" -f "$key"
  fi
  if ! grep -qs '^github.com ' "$ssh_dir/known_hosts"; then
    local scanned
    scanned=$(ssh-keyscan -t ed25519 github.com 2>/dev/null)
    [[ $(ssh-keygen -lf - <<<"$scanned" | awk '{print $2}') == "$GITHUB_ED25519_FP" ]] ||
      die "GitHub's SSH host key did not match its published fingerprint"
    printf '%s\n' "$scanned" >>"$ssh_dir/known_hosts"
    chown "$APP_USER:$APP_USER" "$ssh_dir/known_hosts"
  fi
  if ! run_app git ls-remote --exit-code "$REPO_URL" "$BRANCH" >/dev/null 2>&1; then
    cat >&2 <<EOF

This server can't read the repository yet. Add its deploy key on GitHub:
  1. Open https://github.com/${REPO_URL#git@github.com:} -> Settings -> Deploy keys -> Add deploy key
  2. Title: $(hostname), leave "Allow write access" unchecked
  3. Paste this key:

$(cat "$key.pub")

Then run this script again.
EOF
    exit 1
  fi
}

pull_code() {
  if [[ -d $REPO/.git ]]; then
    log "Pulling $BRANCH"
    run_app git -C "$REPO" pull --ff-only origin "$BRANCH" ||
      die "git pull failed. The server copy must not have local changes."
  else
    log "Cloning $REPO_URL"
    run_app git clone --branch "$BRANCH" "$REPO_URL" "$REPO"
  fi
}

# Creates the production env file once. The database password is generated here
# and never printed; SMTP settings are added later by hand.
write_env() {
  ENV_CREATED=0
  [[ -f $ENV_FILE ]] && return
  log "Creating $ENV_FILE"
  install -d -m 750 -o root -g "$APP_USER" "$(dirname "$ENV_FILE")"
  local password
  password=$(openssl rand -hex 24)
  (
    umask 027
    cat >"$ENV_FILE" <<EOF
# BigTree portal production settings. Read by systemd and by the deploy script.
# One KEY=value per line, no quotes. After editing: sudo systemctl restart $APP
SITE_ENV=production
NODE_ENV=production
DATABASE_URL=mysql://$DB_USER:$password@127.0.0.1:3306/$DB_NAME

# Cloudflare Turnstile bot check on all forms. Leave both empty to switch it off.
# The site key is read at build time: after changing it run this script with --update.
TURNSTILE_SITE_KEY=
TURNSTILE_SECRET_KEY=

# Enquiry email notifications. Leave SMTP_HOST empty to disable.
SMTP_HOST=
SMTP_PORT=587
SMTP_USER=
SMTP_PASSWORD=
SMTP_FROM=
ENQUIRY_NOTIFY_TO=
EOF
  )
  chown root:"$APP_USER" "$ENV_FILE"
  chmod 640 "$ENV_FILE"
  ENV_CREATED=1
}

setup_database() {
  log "Setting up database $DB_NAME"
  sql -e "SELECT 1" >/dev/null 2>&1 ||
    die "Can't connect to the database server as root over the local socket."

  local password user_exists db_exists
  password=$(sed -nE "s#^DATABASE_URL=mysql://[^:]+:([^@]+)@.*#\1#p" "$ENV_FILE")
  [[ -n $password ]] || die "DATABASE_URL in $ENV_FILE is missing or malformed"
  user_exists=$(sql -e "SELECT COUNT(*) FROM mysql.user WHERE User='$DB_USER'")
  db_exists=$(sql -e "SELECT COUNT(*) FROM information_schema.SCHEMATA WHERE SCHEMA_NAME='$DB_NAME'")

  # A fresh env file next to an existing user or database means they belong to
  # something else: never take them over or change their password.
  if [[ $ENV_CREATED == 1 ]] && ((user_exists > 0 || db_exists > 0)); then
    rm -f "$ENV_FILE"
    die "Database user '$DB_USER' or database '$DB_NAME' already exists. Change DB_USER/DB_NAME in this script."
  fi

  # Password goes through stdin, never the command line.
  sql <<EOF
CREATE DATABASE IF NOT EXISTS \`$DB_NAME\` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE USER IF NOT EXISTS '$DB_USER'@'localhost' IDENTIFIED BY '$password';
CREATE USER IF NOT EXISTS '$DB_USER'@'127.0.0.1' IDENTIFIED BY '$password';
ALTER USER '$DB_USER'@'localhost' IDENTIFIED BY '$password';
ALTER USER '$DB_USER'@'127.0.0.1' IDENTIFIED BY '$password';
GRANT ALL PRIVILEGES ON \`$DB_NAME\`.* TO '$DB_USER'@'localhost';
GRANT ALL PRIVILEGES ON \`$DB_NAME\`.* TO '$DB_USER'@'127.0.0.1';
FLUSH PRIVILEGES;
EOF
}

write_service() {
  log "Writing systemd service $APP"
  cat >"$UNIT" <<EOF
# Generated by deploy_bt_portal.sh
[Unit]
Description=BigTree UAE portal (Next.js)
After=network-online.target mariadb.service mysql.service
Wants=network-online.target

[Service]
Type=simple
User=$APP_USER
Group=$APP_USER
WorkingDirectory=$CURRENT
EnvironmentFile=$ENV_FILE
ExecStart=$NODE_DIR/bin/node node_modules/next/dist/bin/next start --hostname 127.0.0.1 --port $PORT
Restart=on-failure
RestartSec=5
NoNewPrivileges=true
PrivateTmp=true
ProtectSystem=strict
ProtectHome=true
ReadWritePaths=$RELEASES

[Install]
WantedBy=multi-user.target
EOF
  systemctl daemon-reload
  systemctl enable "$APP" >/dev/null
}

# ------------------------------------------------------------ Build/release ---

# Builds HEAD into a new release directory and applies migrations.
# Sets RELEASE. Leaves the running site untouched if anything fails.
build_release() {
  local sha
  sha=$(run_app git -C "$REPO" rev-parse --short HEAD)
  RELEASE=$RELEASES/$(date +%Y%m%d%H%M%S)-$sha
  log "Building release $(basename "$RELEASE")"
  run_app mkdir -p "$RELEASE"
  run_app bash -c "git -C '$REPO' archive HEAD | tar -x -C '$RELEASE'"

  # --include=dev: the build needs Prisma, TypeScript and Tailwind even though NODE_ENV=production.
  if ! run_app bash -c "cd '$RELEASE' && npm ci --include=dev --no-audit --no-fund && npm run build"; then
    rm -rf "$RELEASE"
    die "Build failed. The running site was not changed."
  fi

  # DATABASE DISABLED for now: re-enable when the database is set up.
  # log "Applying database migrations"
  # run_app bash -c "cd '$RELEASE' && npx prisma migrate deploy" ||
  #   die "Migrations failed. The running site was not changed; check the output above."
}

wait_healthy() {
  for _ in {1..30}; do
    curl -fs -o /dev/null "http://127.0.0.1:$PORT/" && return 0 # quiet while the app boots
    sleep 2
  done
  return 1
}

# Points `current` at the new release, restarts, and rolls back if the site doesn't answer.
activate_release() {
  local previous
  previous=$(readlink -f "$CURRENT" 2>/dev/null || true)
  ln -sfn "$RELEASE" "$CURRENT.next"
  mv -Tf "$CURRENT.next" "$CURRENT"

  log "Restarting $APP"
  systemctl restart "$APP"
  if wait_healthy; then
    log "Site is up on 127.0.0.1:$PORT ($(basename "$RELEASE"))"
  elif [[ -n $previous && -d $previous ]]; then
    ln -sfn "$previous" "$CURRENT.next"
    mv -Tf "$CURRENT.next" "$CURRENT"
    systemctl restart "$APP"
    die "New release did not start; rolled back to $(basename "$previous"). Logs: journalctl -u $APP -n 100"
  else
    die "The site did not start. Logs: journalctl -u $APP -n 100"
  fi

  # Keep the newest releases, never the active one.
  local active old
  active=$(readlink -f "$CURRENT")
  while IFS= read -r old; do
    [[ $old == "$active" ]] || rm -rf "$old"
  done < <(find "$RELEASES" -mindepth 1 -maxdepth 1 -type d | sort -r | tail -n +$((KEEP_RELEASES + 1)))
}

# ------------------------------------------------------------- Nginx + TLS ---

proxy_block() {
  cat <<EOF
    location / {
        proxy_pass http://127.0.0.1:$PORT;
        proxy_http_version 1.1;
        proxy_set_header Host \$host;
        proxy_set_header X-Forwarded-Host \$host;
        proxy_set_header X-Forwarded-Proto \$scheme;
        # Overwritten, not appended, so visitors can't spoof the IP used for rate limiting.
        proxy_set_header X-Real-IP \$remote_addr;
        proxy_set_header X-Forwarded-For \$remote_addr;
        proxy_read_timeout 60s;
    }
EOF
}

acme_block() {
  cat <<EOF
    location ^~ /.well-known/acme-challenge/ {
        root $ACME_ROOT;
        default_type text/plain;
    }
EOF
}

# HTTP only: enough for Let's Encrypt to verify the domain.
write_nginx_http() {
  cat >"$NGINX_SITE" <<EOF
# Generated by deploy_bt_portal.sh (temporary, until the certificate exists)
server {
    listen 80;
    listen [::]:80;
    server_name $DOMAIN $WWW_DOMAIN;
$(acme_block)
$(proxy_block)
}
EOF
}

# Final config: everything redirects to https://bigtree.ae, the canonical URL.
write_nginx_https() {
  local tls="    ssl_certificate $CERT_DIR/fullchain.pem;
    ssl_certificate_key $CERT_DIR/privkey.pem;
    ssl_protocols TLSv1.2 TLSv1.3;
    ssl_session_cache shared:${APP//-/_}_tls:10m;
    ssl_session_timeout 1d;"
  cat >"$NGINX_SITE" <<EOF
# Generated by deploy_bt_portal.sh. Re-running the installer rewrites this file.

server {
    listen 80;
    listen [::]:80;
    server_name $DOMAIN $WWW_DOMAIN;
$(acme_block)
    location / {
        return 301 https://$DOMAIN\$request_uri;
    }
}

server {
    listen 443 ssl http2;
    listen [::]:443 ssl http2;
    server_name $WWW_DOMAIN;
$tls
    return 301 https://$DOMAIN\$request_uri;
}

server {
    listen 443 ssl http2;
    listen [::]:443 ssl http2;
    server_name $DOMAIN;
$tls
    client_max_body_size 1m;
$(proxy_block)
}
EOF
}

reload_nginx() {
  ln -sfn "$NGINX_SITE" "$NGINX_LINK"
  if ! nginx -t 2>/dev/null; then
    nginx -t || true
    rm -f "$NGINX_LINK"
    die "Nginx config test failed; the site was disabled again so other sites keep working."
  fi
  systemctl reload nginx
}

check_dns() {
  local ips resolved name
  ips=" $(hostname -I) "
  for name in "$DOMAIN" "$WWW_DOMAIN"; do
    resolved=$(getent ahostsv4 "$name" | awk '{print $1}' | sort -u | tr '\n' ' ')
    [[ -n $resolved ]] || die "$name does not resolve. Check the DNS A record."
    local ip ok=0
    for ip in $resolved; do [[ $ips == *" $ip "* ]] && ok=1; done
    if ((ok == 0)) && [[ ${SKIP_DNS_CHECK:-0} != 1 ]]; then
      die "$name points to $resolved but this server has$ips. Fix DNS, or if the server is behind NAT run with SKIP_DNS_CHECK=1."
    fi
  done
}

setup_nginx_and_tls() {
  install -d -m 755 "$ACME_ROOT"
  "${CERTBOT[@]}" --version >/dev/null 2>&1 ||
    die "certbot does not run (${CERTBOT[*]}). Check: ${CERTBOT[*]} --version"
  if [[ ! -f $CERT_DIR/fullchain.pem ]]; then
    check_dns
    log "Configuring Nginx (HTTP) for certificate validation"
    write_nginx_http
    reload_nginx
    log "Requesting a Let's Encrypt certificate for $DOMAIN and $WWW_DOMAIN"
    "${CERTBOT[@]}" certonly --webroot -w "$ACME_ROOT" --cert-name "$DOMAIN" \
      -d "$DOMAIN" -d "$WWW_DOMAIN" --email "$CERTBOT_EMAIL" \
      --agree-tos --no-eff-email --non-interactive --keep-until-expiring
  fi

  # Reload Nginx after each renewal so it serves the new certificate.
  install -d "$(dirname "$RENEW_HOOK")"
  printf '#!/bin/sh\nsystemctl reload nginx\n' >"$RENEW_HOOK"
  chmod 755 "$RENEW_HOOK"

  # Our own renewal timer for this certificate only, using the same certbot
  # command as above. Ubuntu's certbot.timer is left exactly as it is.
  cat >"$RENEW_UNIT.service" <<EOF
# Generated by deploy_bt_portal.sh
[Unit]
Description=Renew the Let's Encrypt certificate for $DOMAIN
After=network-online.target
Wants=network-online.target

[Service]
Type=oneshot
ExecStart=${CERTBOT[*]} renew --cert-name $DOMAIN --quiet
EOF
  cat >"$RENEW_UNIT.timer" <<EOF
# Generated by deploy_bt_portal.sh
[Unit]
Description=Twice daily renewal check for $DOMAIN

[Timer]
OnCalendar=*-*-* 03,15:00:00
RandomizedDelaySec=1h
Persistent=true

[Install]
WantedBy=timers.target
EOF
  systemctl daemon-reload
  systemctl enable --now "$(basename "$RENEW_UNIT").timer" >/dev/null

  log "Configuring Nginx (HTTPS)"
  write_nginx_https
  reload_nginx
}

check_firewall() {
  command -v ufw >/dev/null || return 0
  local status
  status=$(ufw status 2>/dev/null || true)
  grep -q "Status: active" <<<"$status" || return 0
  grep -qE "^(80|443|Nginx (Full|HTTP|HTTPS))" <<<"$status" ||
    warn "UFW is active and may block ports 80/443. Allow them with: sudo ufw allow 'Nginx Full'"
}

# -------------------------------------------------------------------- Main ---

SCRIPT=$(readlink -f "$0")
cd / # The app user must never start in an unreadable directory such as /root.

MODE=install
MODE_FLAG=
case ${1:-} in
  "") ;;
  --update) MODE=update MODE_FLAG=--update ;;
  -h | --help) usage ;;
  *) die "Unknown option '$1'. Use --update or no option." ;;
esac

# One deploy at a time.
exec 9>"/run/$APP-deploy.lock"
flock -n 9 || die "Another deploy is already running."

if [[ $MODE == update ]]; then
  [[ $EUID -eq 0 ]] || die "Run as root: sudo bash $0 --update"
  [[ -d $REPO/.git && -f $ENV_FILE && -f $UNIT ]] ||
    die "Not installed yet. Run without --update first."
  install_node
  pull_code
  build_release
  activate_release
  log "Update complete: https://$DOMAIN/"
  exit 0
fi

preflight
install_packages
install_node
create_user
setup_git_access
pull_code
write_env
# setup_database   # DATABASE DISABLED for now: re-enable when the database is set up.
write_service
build_release
activate_release
setup_nginx_and_tls
check_firewall

cat <<EOF

$(log "Install complete: https://$DOMAIN/")
  Service:      sudo systemctl status $APP     Logs: sudo journalctl -u $APP -f
  Settings:     $ENV_FILE (add SMTP settings, then: sudo systemctl restart $APP)
  Update:       sudo bash $REPO/deploy_bt_portal.sh --update   (or this copy: $SCRIPT)
  Releases:     $RELEASES (active: $(basename "$(readlink -f "$CURRENT")"))
EOF
