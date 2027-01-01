// Smoke test of the production build, run the way production runs it.
//
// Starts `next start --hostname 127.0.0.1` (as deploy_bt_portal.sh does) on a
// free port and sends nginx's proxy headers, then checks the Markdown versions
// of the pages, Accept negotiation, the internal /md/ route, the IndexNow key
// file, and that X-Robots-Tag is sent on .md URLs only (not on HTML pages,
// sitemap.xml, robots.txt or llms.txt). Needs a
// production build first: `npm run build && npm run smoke:prod`.
//
// It reads the page list from the server's own /sitemap.xml, which is built
// from the page registry, so new pages are checked automatically.

import { spawn } from "node:child_process";
import { createServer } from "node:net";
import { INDEXNOW_KEY } from "../src/lib/indexnow-key.mjs";

const nginxHeaders = {
  Host: "bigtree.ae",
  "X-Forwarded-Host": "bigtree.ae",
  "X-Forwarded-Proto": "https",
  "X-Forwarded-For": "203.0.113.7",
  "X-Real-IP": "203.0.113.7",
};
const browserAccept =
  "text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,*/*;q=0.8";
const spoof = { "x-bt-markdown-target": "contact" };

const freePort = () =>
  new Promise((resolve, reject) => {
    const server = createServer();
    server.on("error", reject);
    server.listen(0, "127.0.0.1", () => {
      const { port } = server.address();
      server.close(() => resolve(port));
    });
  });

const port = await freePort();
const app = spawn(
  process.execPath,
  ["node_modules/next/dist/bin/next", "start", "--hostname", "127.0.0.1", "--port", String(port)],
  { env: { ...process.env, SITE_ENV: "production", NODE_ENV: "production" }, stdio: "pipe" },
);
let log = "";
app.stdout.on("data", (chunk) => (log += chunk));
app.stderr.on("data", (chunk) => (log += chunk));

const get = async (path, headers = {}) => {
  const res = await fetch(`http://127.0.0.1:${port}${path}`, {
    headers: { ...nginxHeaders, ...headers },
    redirect: "manual",
  });
  return { status: res.status, headers: res.headers, body: await res.text() };
};

const failures = [];
let checks = 0;
const check = (ok, label) => {
  checks++;
  if (!ok) failures.push(label);
};
const isMarkdown = (res) =>
  res.status === 200 &&
  res.headers.get("content-type") === "text/markdown; charset=utf-8" &&
  res.body.startsWith("---\n");
const isHtml = (res) =>
  res.status === 200 &&
  res.headers.get("content-type")?.startsWith("text/html") &&
  res.body.startsWith("<!DOCTYPE html>");
const describe = (res) => `${res.status} ${res.headers.get("content-type")}`;

/** "/materials/" → "/materials.md", "/" → "/index.md", "/ar/" → "/ar/index.md". */
const markdownPath = (pagePath) => {
  const trimmed = pagePath.replace(/\/$/, "");
  return `${trimmed === "" || trimmed === "/ar" ? `${trimmed}/index` : trimmed}.md`;
};

try {
  for (let i = 0; ; i++) {
    if (app.exitCode !== null) throw new Error(`next start exited:\n${log}`);
    if (i > 100) throw new Error(`next start did not answer:\n${log}`);
    try {
      await fetch(`http://127.0.0.1:${port}/robots.txt`);
      break;
    } catch {
      await new Promise((r) => setTimeout(r, 100));
    }
  }

  const sitemap = await get("/sitemap.xml");
  const pagePaths = [...sitemap.body.matchAll(/<loc>https:\/\/bigtree\.ae([^<]*)<\/loc>/g)].map(
    (m) => m[1],
  );
  check(pagePaths.length > 0 && pagePaths.some((p) => p.startsWith("/ar/")), "sitemap lists pages");

  for (const pagePath of pagePaths) {
    const md = markdownPath(pagePath);
    const res = await get(md);
    check(isMarkdown(res), `${md}: expected 200 Markdown, got ${describe(res)}`);
    check(
      res.headers.get("link") === `<https://bigtree.ae${pagePath}>; rel="canonical"`,
      `${md}: canonical Link header`,
    );
    check(res.headers.get("x-robots-tag") === "noindex, follow", `${md}: X-Robots-Tag`);
    // Only the .md versions carry X-Robots-Tag: the HTML page stays indexable.
    const html = await get(pagePath, { Accept: browserAccept });
    check(
      isHtml(html) && !html.headers.has("x-robots-tag"),
      `${pagePath}: HTML should have no X-Robots-Tag, got ${describe(html)} ${html.headers.get("x-robots-tag")}`,
    );
    const spoofed = await get(md, { "x-bt-markdown-target": "contact" });
    check(spoofed.body === res.body, `${md}: a client-sent hand-off header changes the response`);
  }

  for (const pagePath of ["/", "/ar/", "/contact/"]) {
    const md = await get(pagePath, { Accept: "text/markdown" });
    check(isMarkdown(md), `${pagePath} with Accept: text/markdown: got ${describe(md)}`);
    check(
      /\bAccept\b/.test(md.headers.get("vary") ?? ""),
      `${pagePath} Markdown: Vary should include Accept`,
    );
    check(
      md.body === (await get(markdownPath(pagePath))).body,
      `${pagePath} Markdown: differs from ${markdownPath(pagePath)}`,
    );
    for (const accept of [browserAccept, "text/html, text/markdown;q=0.5"]) {
      const html = await get(pagePath, { Accept: accept });
      check(isHtml(html), `${pagePath} with Accept: ${accept}: got ${describe(html)}`);
      check(html.headers.get("x-nextjs-cache") === "HIT", `${pagePath}: HTML not prerendered`);
    }
    const spoofed = await get(pagePath, { Accept: browserAccept, ...spoof });
    check(
      isHtml(spoofed),
      `${pagePath}: a client-sent hand-off header served ${describe(spoofed)}`,
    );
    const spoofedMd = await get(pagePath, { Accept: "text/markdown", ...spoof });
    check(spoofedMd.body === md.body, `${pagePath}: a hand-off header changed its Markdown`);
  }

  for (const path of ["/no-such-page.md", "/ar.md", "/md/contact/", "/md/index/"]) {
    for (const headers of [{}, spoof]) {
      const res = await get(path, headers);
      check(
        res.status === 404 && res.headers.get("content-type") === "text/markdown; charset=utf-8",
        `${path}${headers === spoof ? " (spoofed header)" : ""}: expected 404 Markdown, got ${describe(res)}`,
      );
      check(res.headers.get("x-robots-tag") === "noindex, follow", `${path}: X-Robots-Tag`);
    }
  }

  // Agent files and other URLs ignore a client-sent hand-off header.
  for (const path of ["/AGENTS.md", "/agents.md", "/auth.md", "/sitemap.md"]) {
    const res = await get(path, spoof);
    check(
      res.status === 200 && res.body === (await get(path)).body && res.body.startsWith("# "),
      `${path} (spoofed header): got ${describe(res)}`,
    );
    check(res.headers.get("x-robots-tag") === "noindex, follow", `${path}: X-Robots-Tag`);
  }
  // Files search engines and agents must read stay free of X-Robots-Tag.
  for (const path of ["/sitemap.xml", "/robots.txt", "/llms.txt"]) {
    const res = await get(path);
    check(
      res.status === 200 && !res.headers.has("x-robots-tag"),
      `${path}: expected 200 with no X-Robots-Tag, got ${res.status} ${res.headers.get("x-robots-tag")}`,
    );
  }
  for (const path of ["/llms.txt", "/llms-full.txt", "/ai.txt", "/.well-known/security.txt"]) {
    const res = await get(path, spoof);
    check(
      res.status === 200 && res.headers.get("content-type")?.startsWith("text/plain"),
      `${path} (spoofed header): got ${describe(res)}`,
    );
  }
  const thankYou = await get("/contact/thank-you/", { Accept: browserAccept, ...spoof });
  check(isHtml(thankYou), `/contact/thank-you/ (spoofed header): got ${describe(thankYou)}`);

  // IndexNow key file: exactly the key, with no trailing-slash redirect.
  const keyPath = `/${INDEXNOW_KEY}.txt`;
  for (const headers of [{}, spoof]) {
    const res = await get(keyPath, headers);
    check(
      res.status === 200 &&
        res.headers.get("content-type") === "text/plain; charset=utf-8" &&
        res.body === INDEXNOW_KEY,
      `${keyPath}${headers === spoof ? " (spoofed header)" : ""}: expected 200 text/plain with the key, got ${describe(res)}`,
    );
  }
} catch (error) {
  failures.push(String(error));
} finally {
  app.kill();
}

if (failures.length) {
  console.error(`smoke:prod failed ${failures.length} of ${checks} checks:`);
  for (const failure of failures) console.error(`  - ${failure}`);
  if (/error/i.test(log)) console.error(`\nServer log:\n${log}`);
  process.exit(1);
}
console.log(`smoke:prod passed ${checks} checks on next start --hostname 127.0.0.1:${port}`);
