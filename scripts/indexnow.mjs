// IndexNow: tells Bing, Yandex, Seznam, Naver and Yep which pages changed, so
// they recrawl them within minutes instead of waiting for the sitemap. Run by
// deploy_bt_portal.sh once a new release is live; never by the app itself.
//
//   node scripts/indexnow.mjs --state <file>   Submit new, changed and removed pages.
//   node scripts/indexnow.mjs --dry-run        Print what would be sent; change nothing.
//
// The live sitemap gives every page a lastmod: the date of the last commit that
// changed its sources. The state file keeps, per URL, the lastmod last
// accepted by IndexNow, so a deploy submits only pages that are new, changed or
// gone since then. Without a state file (the first run) every page is sent.

import { realpathSync } from "node:fs";
import { readFile, rename, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { parseArgs } from "node:util";
import { INDEXNOW_KEY } from "../src/lib/indexnow-key.mjs";

export const HOST = "bigtree.ae";
const ORIGIN = `https://${HOST}`;
export const SITEMAP_URL = `${ORIGIN}/sitemap.xml`;
export const KEY_LOCATION = `${ORIGIN}/${INDEXNOW_KEY}.txt`;
export const ENDPOINT = "https://api.indexnow.org/indexnow";
export const MAX_URLS_PER_REQUEST = 10_000;
const TIMEOUT_MS = 15_000;

const entities = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'" };
const decode = (text) =>
  text.trim().replace(/&(amp|lt|gt|quot|apos);/g, (_, name) => entities[name]);

/** @typedef {{ url: string, lastmod: string | null }} Entry */
/** @typedef {Record<string, string | null>} State URL → lastmod last accepted. */

/**
 * Every <url> of a sitemap as { url, lastmod }, with lastmod null when missing.
 * @param {string} xml
 * @returns {Entry[]}
 */
export function parseSitemap(xml) {
  return [...xml.matchAll(/<url>([\s\S]*?)<\/url>/g)].map(([, block]) => {
    const loc = block.match(/<loc>([^<]*)<\/loc>/);
    if (!loc) throw new Error("a sitemap <url> has no <loc>");
    const lastmod = block.match(/<lastmod>([^<]*)<\/lastmod>/);
    return { url: decode(loc[1]), lastmod: lastmod ? decode(lastmod[1]) : null };
  });
}

/**
 * The sitemap entries that may be submitted. Refuses the whole sitemap if any
 * URL is off https://bigtree.ae (a staging or preview build). Keeps page URLs
 * only: pages end in "/", so .md versions, agent files and /api/ never pass.
 * @param {Entry[]} entries
 * @returns {Entry[]}
 */
export function pagesOnly(entries) {
  for (const { url } of entries) {
    if (new URL(url).origin !== ORIGIN) {
      throw new Error(`the sitemap lists ${url}, which is not on ${ORIGIN}; refusing to submit`);
    }
  }
  return entries.filter(({ url }) => {
    const { pathname } = new URL(url);
    return pathname.endsWith("/") && !pathname.startsWith("/api/");
  });
}

/**
 * What to submit, compared with the state of the last accepted submission
 * (null when there is none). Returns each change with its reason, and the state
 * to save once IndexNow accepts them. URLs gone from the sitemap are submitted
 * once, so engines see the 404 or redirect, and then leave the state.
 * @param {Entry[]} pages
 * @param {State | null} state
 * @returns {{ changes: { url: string, reason: string }[], next: State }}
 */
export function diffAgainstState(pages, state) {
  const next = Object.fromEntries(pages.map(({ url, lastmod }) => [url, lastmod]));
  const changes = [];
  for (const { url, lastmod } of pages) {
    if (state === null) changes.push({ url, reason: "first run" });
    else if (!Object.hasOwn(state, url)) changes.push({ url, reason: "new" });
    else if (state[url] !== lastmod) changes.push({ url, reason: "changed" });
  }
  for (const url of Object.keys(state ?? {})) {
    if (!Object.hasOwn(next, url)) changes.push({ url, reason: "removed" });
  }
  return { changes, next };
}

/**
 * Splits a list into requests of at most `size` URLs.
 * @template T
 * @param {T[]} items
 * @returns {T[][]}
 */
export function chunk(items, size = MAX_URLS_PER_REQUEST) {
  const chunks = [];
  for (let i = 0; i < items.length; i += size) chunks.push(items.slice(i, i + size));
  return chunks;
}

/** The saved state, or null when there is no state file yet. */
async function readState(path) {
  let text;
  try {
    text = await readFile(path, "utf8");
  } catch (error) {
    if (error.code === "ENOENT") return null;
    throw error;
  }
  let state;
  try {
    state = JSON.parse(text);
  } catch {
    // Not JSON: reported just below.
  }
  if (!state || typeof state !== "object" || Array.isArray(state)) {
    throw new Error(
      `${path} is not a valid state file; fix it, or delete it to resubmit every page`,
    );
  }
  return state;
}

/** Replaces the state file atomically: a crash leaves the old file or the new one. */
async function writeState(path, state) {
  const temp = `${path}.${process.pid}.tmp`;
  await writeFile(temp, `${JSON.stringify(state, null, 2)}\n`);
  await rename(temp, path);
}

const summary = (urls, statuses) => {
  const sample = urls.slice(0, 5).join(", ");
  const more = urls.length > 5 ? ` (+${urls.length - 5} more)` : "";
  return `IndexNow: sent ${urls.length} URL(s), HTTP ${statuses.join(", ")}: ${sample}${more}`;
};

/**
 * One IndexNow run; resolves to the exit code. fetch, env and log are injected
 * so tests never touch the network. A network error rejects, and like any
 * failure leaves the state file as it was, so the next deploy retries.
 * @param {{
 *   dryRun?: boolean,
 *   statePath?: string,
 *   env?: Record<string, string | undefined>,
 *   fetch?: typeof fetch,
 *   log?: (line: string) => void,
 * }} options
 * @returns {Promise<number>}
 */
export async function run({
  dryRun = false,
  statePath,
  env = process.env,
  fetch: fetchUrl = fetch,
  log = console.log,
}) {
  if (!dryRun && env.SITE_ENV !== "production") {
    log(`IndexNow: SITE_ENV is "${env.SITE_ENV ?? ""}", not "production"; nothing sent.`);
    return 1;
  }
  const get = (url, init) =>
    fetchUrl(url, { ...init, redirect: "manual", signal: AbortSignal.timeout(TIMEOUT_MS) });

  const sitemap = await get(SITEMAP_URL);
  if (sitemap.status !== 200) {
    log(`IndexNow: ${SITEMAP_URL} answered HTTP ${sitemap.status}; nothing sent.`);
    return 1;
  }
  const pages = pagesOnly(parseSitemap(await sitemap.text()));
  if (pages.length === 0) {
    log(`IndexNow: ${SITEMAP_URL} lists no pages; nothing sent.`);
    return 1;
  }
  const state = statePath ? await readState(statePath) : null;
  const { changes, next } = diffAgainstState(pages, state);
  if (changes.length === 0) {
    log("IndexNow: no new, changed or removed pages since the last submission; nothing sent.");
    return 0;
  }
  const urlList = changes.map(({ url }) => url);

  const keyFile = await get(KEY_LOCATION);
  const keyOk = keyFile.status === 200 && (await keyFile.text()) === INDEXNOW_KEY;

  if (dryRun) {
    const requests = chunk(urlList).length;
    log(
      `IndexNow dry run: would POST ${urlList.length} URL(s) to ${ENDPOINT} in ${requests} request(s)` +
        `${state === null ? " (no state file: first run)" : ""}, host ${HOST}, keyLocation ${KEY_LOCATION}:`,
    );
    for (const { url, reason } of changes) log(`  ${reason.padEnd(9)}  ${url}`);
    log(
      keyOk
        ? "Key file: returns the key."
        : `Key file: HTTP ${keyFile.status}, not the key; a real run would stop here.`,
    );
    if (env.SITE_ENV !== "production")
      log('SITE_ENV is not "production": a real run would refuse.');
    log("Dry run: nothing sent, no state written.");
    return 0;
  }

  if (!keyOk) {
    log(`IndexNow: ${KEY_LOCATION} answered HTTP ${keyFile.status} without the key; nothing sent.`);
    return 1;
  }
  const statuses = [];
  for (const batch of chunk(urlList)) {
    const response = await get(ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json; charset=utf-8" },
      body: JSON.stringify({
        host: HOST,
        key: INDEXNOW_KEY,
        keyLocation: KEY_LOCATION,
        urlList: batch,
      }),
    });
    statuses.push(response.status);
    if (response.status !== 200 && response.status !== 202) {
      log(`${summary(urlList, statuses)}. State kept; the next deploy retries.`);
      return 1;
    }
  }
  await writeState(statePath, next);
  log(summary(urlList, statuses));
  return 0;
}

// Command line. realpath on both sides: the deploy runs the script through the
// `current` symlink, and Node reports the module at its real path.
if (process.argv[1] && realpathSync(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const { values } = parseArgs({
    options: { "dry-run": { type: "boolean", default: false }, state: { type: "string" } },
  });
  if (!values["dry-run"] && !values.state) {
    console.error("Usage: node scripts/indexnow.mjs --state <file> | --dry-run [--state <file>]");
    process.exit(2);
  }
  try {
    process.exitCode = await run({ dryRun: values["dry-run"], statePath: values.state });
  } catch (error) {
    const cause = error.cause?.message ? ` (${error.cause.message})` : "";
    console.log(`IndexNow: failed: ${error.message}${cause}. State kept; the next deploy retries.`);
    process.exitCode = 1;
  }
}
