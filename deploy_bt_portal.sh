#!/usr/bin/env bash
#
# BigTree UAE portal: install or update on Ubuntu 24.04.
#
#   sudo bash deploy_bt_portal.sh            First install. Safe to re-run: every step is idempotent.
#   sudo bash deploy_bt_portal.sh --update   Pull, build and restart, with automatic rollback.
#   Add --no-indexnow to either to skip telling search engines (IndexNow) which pages changed.
#
# Install sets up: Node.js 24 (private copy, does not touch any system Node), a
# dedicated system user, a GitHub deploy key, the production environment file, a systemd service, an Nginx site and a Let's
# Encrypt certificate with automatic renewal.
#
# Every deploy builds a new release next to the running one and only switches
# when the build succeeds, so a failed update never takes the
# site down. The last releases are kept for manual rollback.
#
# The script only creates its own files. It never edits other Nginx sites,
# the firewall or DNS.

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
KEEP_RELEASES=5

BASE=/opt/$APP
REPO=$BASE/repo
RELEASES=$BASE/releases
CURRENT=$BASE/current
SHARED=$BASE/shared                    # Kept across releases.
INDEXNOW_STATE=$SHARED/indexnow-state.json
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
  sed -n '3,7p' "$SCRIPT" | sed 's/^# \{0,1\}//'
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
  apt-get install -yq git curl ca-certificates xz-utils nginx certbot

  systemctl enable --now nginx >/dev/null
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

# Creates the production env file once. Turnstile keys and the SMTP password
# are added later by hand; this script never prints them.
write_env() {
  [[ -f $ENV_FILE ]] && return
  log "Creating $ENV_FILE"
  install -d -m 750 -o root -g "$APP_USER" "$(dirname "$ENV_FILE")"
  (
    umask 027
    cat >"$ENV_FILE" <<EOF
# BigTree portal production settings. Read by systemd and by the deploy script.
# One KEY=value per line, no quotes. After editing: sudo systemctl restart $APP
SITE_ENV=production
NODE_ENV=production

# Cloudflare Turnstile bot check on all forms. Leave both empty to switch it off.
# The site key is read at build time: after changing it run this script with --update.
TURNSTILE_SITE_KEY=
TURNSTILE_SECRET_KEY=

# Lead capture by email: every form submission is emailed here, nothing is stored.
# WP_SMTP_SECURE: tls (STARTTLS, port 587), ssl (port 465) or none.
WP_SMTP_HOST=
WP_SMTP_PORT=587
WP_SMTP_USER=
WP_SMTP_PASS=
WP_SMTP_SECURE=tls
WP_SMTP_FROM=
WP_SMTP_FROM_NAME=BigTree Group
To_ADDRESS=
CC_ADDRESS=
CC_ENABLED=OFF
EOF
  )
  chown root:"$APP_USER" "$ENV_FILE"
  chmod 640 "$ENV_FILE"
}

# Settings the app reads, with their defaults. An env file from an older version
# of this script gets the missing ones appended; existing values never change.
ENV_DEFAULTS=(
  TURNSTILE_SITE_KEY= TURNSTILE_SECRET_KEY=
  WP_SMTP_HOST= WP_SMTP_PORT=587 WP_SMTP_USER= WP_SMTP_PASS= WP_SMTP_SECURE=tls
  WP_SMTP_FROM= "WP_SMTP_FROM_NAME=BigTree Group" To_ADDRESS= CC_ADDRESS= CC_ENABLED=OFF
)
# Settings from older versions (MariaDB, old SMTP names) that nothing reads any more.
OBSOLETE_ENV_KEYS=(DATABASE_URL SMTP_HOST SMTP_PORT SMTP_USER SMTP_PASSWORD SMTP_FROM ENQUIRY_NOTIFY_TO)

# Brings an existing env file up to date, after a timestamped backup. Never
# prints values.
upgrade_env() {
  local entry key missing=() obsolete=()
  for entry in "${ENV_DEFAULTS[@]}"; do
    key=${entry%%=*}
    grep -q "^$key=" "$ENV_FILE" || missing+=("$entry")
  done
  for key in "${OBSOLETE_ENV_KEYS[@]}"; do
    if grep -q "^$key=" "$ENV_FILE"; then obsolete+=("$key"); fi
  done

  if ((${#missing[@]} + ${#obsolete[@]})); then
    local backup
    backup="$ENV_FILE.bak-$(date +%Y%m%d-%H%M%S)"
    cp -p "$ENV_FILE" "$backup"
    log "Updating $ENV_FILE (backup: $backup)"
    if ((${#obsolete[@]})); then
      echo "Removing unused settings: ${obsolete[*]}"
      sed -i -E \
        -e "/^($(IFS='|' && echo "${obsolete[*]}"))=/d" \
        -e '/^# (MariaDB connection|Enquiry email notifications|Quotation request email)/d' \
        "$ENV_FILE"
    fi
    if ((${#missing[@]})); then
      echo "Adding settings: ${missing[*]%%=*}"
      {
        printf '\n# Lead capture by email: every form submission is emailed here, nothing is stored.\n'
        printf '# WP_SMTP_SECURE: tls (STARTTLS, port 587), ssl (port 465) or none.\n'
        printf '%s\n' "${missing[@]}"
      } >>"$ENV_FILE"
    fi
    chown root:"$APP_USER" "$ENV_FILE"
    chmod 640 "$ENV_FILE"
  fi

  for key in WP_SMTP_HOST WP_SMTP_USER WP_SMTP_PASS WP_SMTP_FROM To_ADDRESS; do
    grep -qE "^$key=.+" "$ENV_FILE" ||
      warn "$key is empty in $ENV_FILE: forms can't email leads until it is set."
  done
}

write_service() {
  log "Writing systemd service $APP"
  cat >"$UNIT" <<EOF
# Generated by deploy_bt_portal.sh
[Unit]
Description=BigTree UAE portal (Next.js)
After=network-online.target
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

# Builds HEAD into a new release directory.
# Sets RELEASE. Leaves the running site untouched if anything fails.
build_release() {
  local sha
  sha=$(run_app git -C "$REPO" rev-parse --short HEAD)
  RELEASE=$RELEASES/$(date +%Y%m%d%H%M%S)-$sha
  log "Building release $(basename "$RELEASE")"
  run_app mkdir -p "$RELEASE"
  run_app bash -c "git -C '$REPO' archive HEAD | tar -x -C '$RELEASE'"

  # --include=dev: the build needs TypeScript and Tailwind even though NODE_ENV=production.
  # GIT_DIR gives the build the repo history (the archive has none), for the sitemap's lastmod.
  if ! run_app bash -c "cd '$RELEASE' && npm ci --include=dev --no-audit --no-fund && GIT_DIR='$REPO/.git' npm run build"; then
    rm -rf "$RELEASE"
    die "Build failed. The running site was not changed."
  fi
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

# ---------------------------------------------------------------- IndexNow ---

# Tells the IndexNow search engines (Bing, Yandex, ...) which pages changed in
# the live release, as the app user with the production env. The state file in
# $SHARED survives releases. Best effort: a failure only warns and never fails
# or rolls back the deploy; the state is kept, so the next deploy retries.
notify_indexnow() {
  if ((INDEXNOW == 0)); then
    log "Skipping IndexNow (--no-indexnow)"
    return 0
  fi
  log "Telling IndexNow which pages changed"
  if ! install -d -m 750 -o "$APP_USER" -g "$APP_USER" "$SHARED" ||
    ! run_app node "$CURRENT/scripts/indexnow.mjs" --state "$INDEXNOW_STATE"; then
    warn "IndexNow notification failed (see above). The deploy is not affected; the next deploy retries."
  fi
  return 0
}

# -------------------------------------------------------------------- Main ---

SCRIPT=$(readlink -f "$0")
cd / # The app user must never start in an unreadable directory such as /root.

MODE=install
MODE_FLAG=
INDEXNOW=1
for arg in "$@"; do
  case $arg in
    --update) MODE=update MODE_FLAG=--update ;;
    --no-indexnow) INDEXNOW=0 ;;
    -h | --help) usage ;;
    *) die "Unknown option '$arg'. Use --update, --no-indexnow or no option." ;;
  esac
done

# One deploy at a time.
exec 9>"/run/$APP-deploy.lock"
flock -n 9 || die "Another deploy is already running."

if [[ $MODE == update ]]; then
  [[ $EUID -eq 0 ]] || die "Run as root: sudo bash $0 --update"
  [[ -d $REPO/.git && -f $ENV_FILE && -f $UNIT ]] ||
    die "Not installed yet. Run without --update first."
  upgrade_env
  install_node
  pull_code
  build_release
  activate_release
  notify_indexnow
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
upgrade_env
write_service
build_release
activate_release
setup_nginx_and_tls
notify_indexnow
check_firewall

cat <<EOF

$(log "Install complete: https://$DOMAIN/")
  Service:      sudo systemctl status $APP     Logs: sudo journalctl -u $APP -f
  Settings:     $ENV_FILE (add Turnstile and SMTP settings, then: sudo bash $SCRIPT --update)
  Update:       sudo bash $REPO/deploy_bt_portal.sh --update   (or this copy: $SCRIPT)
  Releases:     $RELEASES (active: $(basename "$(readlink -f "$CURRENT")"))
EOF
