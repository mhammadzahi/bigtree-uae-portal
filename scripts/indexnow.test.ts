import { existsSync } from "node:fs";
import { mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { INDEXNOW_KEY } from "../src/lib/indexnow-key.mjs";
import {
  chunk,
  diffAgainstState,
  ENDPOINT,
  KEY_LOCATION,
  pagesOnly,
  parseSitemap,
  run,
  SITEMAP_URL,
} from "./indexnow.mjs";

/** A sitemap in the shape Next writes it, with hreflang links in each <url>. */
const sitemapXml = (entries: [loc: string, lastmod?: string][]) =>
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${entries
  .map(
    ([loc, lastmod]) => `<url>
<loc>${loc}</loc>
<xhtml:link rel="alternate" hreflang="en-AE" href="${loc}" />
${lastmod ? `<lastmod>${lastmod}</lastmod>\n` : ""}</url>`,
  )
  .join("\n")}
</urlset>`;

const day1 = "2026-12-10T22:18:11+00:00";
const day2 = "2026-12-19T09:00:00+00:00";
const live = sitemapXml([
  ["https://bigtree.ae/", day1],
  ["https://bigtree.ae/ar/", day1],
  ["https://bigtree.ae/contact/", day1],
]);

/** fetch for the three IndexNow URLs; records every submitted body. */
function fakeFetch({ sitemap = live, key = INDEXNOW_KEY, submit = 202 as number | Error } = {}) {
  const posts: { urlList: string[] }[] = [];
  const fetch = vi.fn(async (input: RequestInfo | URL, init?: RequestInit) => {
    const url = String(input);
    if (url === SITEMAP_URL) return new Response(sitemap);
    if (url === KEY_LOCATION) return new Response(key);
    if (url === ENDPOINT) {
      posts.push(JSON.parse(String(init?.body)));
      if (submit instanceof Error) throw submit;
      return new Response(null, { status: submit });
    }
    throw new Error(`unexpected fetch: ${url}`);
  });
  return { fetch, posts };
}

describe("parseSitemap", () => {
  it("reads every <loc> with its <lastmod>, ignoring hreflang links", () => {
    expect(parseSitemap(live)).toEqual([
      { url: "https://bigtree.ae/", lastmod: day1 },
      { url: "https://bigtree.ae/ar/", lastmod: day1 },
      { url: "https://bigtree.ae/contact/", lastmod: day1 },
    ]);
  });

  it("decodes XML entities and gives a missing lastmod as null", () => {
    expect(parseSitemap(sitemapXml([["https://bigtree.ae/a/?x=1&amp;y=2"]]))).toEqual([
      { url: "https://bigtree.ae/a/?x=1&y=2", lastmod: null },
    ]);
  });
});

describe("pagesOnly", () => {
  it("keeps pages and drops .md versions, agent files and /api/", () => {
    const urls = [
      "https://bigtree.ae/",
      "https://bigtree.ae/materials/",
      "https://bigtree.ae/materials.md",
      "https://bigtree.ae/AGENTS.md",
      "https://bigtree.ae/llms-full.txt",
      "https://bigtree.ae/api/lead/",
    ];
    expect(pagesOnly(urls.map((url) => ({ url, lastmod: day1 }))).map((p) => p.url)).toEqual([
      "https://bigtree.ae/",
      "https://bigtree.ae/materials/",
    ]);
  });

  it.each(["https://staging.bigtree.ae/", "http://bigtree.ae/", "https://www.bigtree.ae/"])(
    "refuses a sitemap that lists %s",
    (url) => {
      const entries = [
        { url: "https://bigtree.ae/", lastmod: day1 },
        { url, lastmod: day1 },
      ];
      expect(() => pagesOnly(entries)).toThrow(/refusing to submit/);
    },
  );
});

describe("diffAgainstState", () => {
  const pages = [
    { url: "https://bigtree.ae/", lastmod: day1 },
    { url: "https://bigtree.ae/contact/", lastmod: day2 },
    { url: "https://bigtree.ae/new/", lastmod: day2 },
  ];

  it("submits every page on the first run", () => {
    const { changes, next } = diffAgainstState(pages, null);
    expect(changes.map((c) => c.reason)).toEqual(["first run", "first run", "first run"]);
    expect(next).toEqual({
      "https://bigtree.ae/": day1,
      "https://bigtree.ae/contact/": day2,
      "https://bigtree.ae/new/": day2,
    });
  });

  it("submits new, changed and removed URLs, and skips unchanged ones", () => {
    const state = {
      "https://bigtree.ae/": day1,
      "https://bigtree.ae/contact/": day1,
      "https://bigtree.ae/gone/": day1,
    };
    const { changes, next } = diffAgainstState(pages, state);
    expect(changes).toEqual([
      { url: "https://bigtree.ae/contact/", reason: "changed" },
      { url: "https://bigtree.ae/new/", reason: "new" },
      { url: "https://bigtree.ae/gone/", reason: "removed" },
    ]);
    // A removed URL is submitted once, then leaves the state.
    expect(Object.keys(next)).not.toContain("https://bigtree.ae/gone/");
    expect(diffAgainstState(pages, next).changes).toEqual([]);
  });
});

describe("chunk", () => {
  it("splits into requests of at most 10,000 URLs", () => {
    const urls = Array.from({ length: 25_001 }, (_, i) => `https://bigtree.ae/${i}/`);
    expect(chunk(urls).map((c: string[]) => c.length)).toEqual([10_000, 10_000, 5_001]);
    expect(chunk([])).toEqual([]);
  });
});

describe("run", () => {
  let dir: string;
  let statePath: string;
  const env = { SITE_ENV: "production" };
  const log = vi.fn();
  beforeEach(async () => {
    dir = await mkdtemp(join(tmpdir(), "indexnow-"));
    statePath = join(dir, "indexnow-state.json");
    log.mockClear();
  });
  afterEach(() => rm(dir, { recursive: true }));

  it("only runs in production", async () => {
    const { fetch } = fakeFetch();
    expect(await run({ statePath, env: { SITE_ENV: "staging" }, fetch, log })).toBe(1);
    expect(await run({ statePath, env: {}, fetch, log })).toBe(1);
    expect(fetch).not.toHaveBeenCalled();
  });

  it("refuses a sitemap that is not bigtree.ae's", async () => {
    const { fetch, posts } = fakeFetch({ sitemap: sitemapXml([["https://staging.bigtree.ae/"]]) });
    await expect(run({ statePath, env, fetch, log })).rejects.toThrow(/refusing to submit/);
    expect(posts).toEqual([]);
    expect(existsSync(statePath)).toBe(false);
  });

  it("submits every page on the first run, then only what changed", async () => {
    const first = fakeFetch();
    expect(await run({ statePath, env, fetch: first.fetch, log })).toBe(0);
    expect(first.posts).toEqual([
      {
        host: "bigtree.ae",
        key: INDEXNOW_KEY,
        keyLocation: `https://bigtree.ae/${INDEXNOW_KEY}.txt`,
        urlList: ["https://bigtree.ae/", "https://bigtree.ae/ar/", "https://bigtree.ae/contact/"],
      },
    ]);
    expect(first.fetch).toHaveBeenCalledWith(
      ENDPOINT,
      expect.objectContaining({
        method: "POST",
        headers: { "Content-Type": "application/json; charset=utf-8" },
      }),
    );
    expect(log).toHaveBeenLastCalledWith(
      expect.stringMatching(/^IndexNow: sent 3 URL\(s\), HTTP 202: /),
    );

    const again = fakeFetch();
    expect(await run({ statePath, env, fetch: again.fetch, log })).toBe(0);
    expect(again.posts).toEqual([]);

    const changed = fakeFetch({
      sitemap: sitemapXml([
        ["https://bigtree.ae/", day1],
        ["https://bigtree.ae/contact/", day2],
      ]),
    });
    expect(await run({ statePath, env, fetch: changed.fetch, log })).toBe(0);
    expect(changed.posts[0].urlList).toEqual([
      "https://bigtree.ae/contact/",
      "https://bigtree.ae/ar/",
    ]);
    expect(JSON.parse(await readFile(statePath, "utf8"))).toEqual({
      "https://bigtree.ae/": day1,
      "https://bigtree.ae/contact/": day2,
    });
  });

  it("does not submit when the key file does not return the key", async () => {
    const { fetch, posts } = fakeFetch({ key: "not the key" });
    expect(await run({ statePath, env, fetch, log })).toBe(1);
    expect(posts).toEqual([]);
    expect(existsSync(statePath)).toBe(false);
  });

  it.each([400, 403, 422, 429, 500])(
    "keeps the old state when IndexNow answers %i",
    async (status) => {
      const old = `${JSON.stringify({ "https://bigtree.ae/": "2026-01-01T00:00:00+00:00" })}\n`;
      await writeFile(statePath, old);
      const { fetch, posts } = fakeFetch({ submit: status });
      expect(await run({ statePath, env, fetch, log })).toBe(1);
      expect(posts).toHaveLength(1);
      expect(await readFile(statePath, "utf8")).toBe(old);
    },
  );

  it("keeps the old state on a network error", async () => {
    const old = `${JSON.stringify({ "https://bigtree.ae/": day1 })}\n`;
    await writeFile(statePath, old);
    const { fetch } = fakeFetch({ submit: new TypeError("fetch failed") });
    await expect(run({ statePath, env, fetch, log })).rejects.toThrow("fetch failed");
    expect(await readFile(statePath, "utf8")).toBe(old);
  });

  it("writes no state after a failed first run", async () => {
    const { fetch } = fakeFetch({ submit: 500 });
    expect(await run({ statePath, env, fetch, log })).toBe(1);
    expect(existsSync(statePath)).toBe(false);
  });

  it("sends nothing and writes nothing on a dry run, outside production too", async () => {
    const { fetch, posts } = fakeFetch();
    expect(await run({ dryRun: true, statePath, env: {}, fetch, log })).toBe(0);
    expect(posts).toEqual([]);
    expect(existsSync(statePath)).toBe(false);
    expect(log).toHaveBeenCalledWith("  first run  https://bigtree.ae/contact/");
  });
});

it("serves the key file from a route folder named after the key", () => {
  expect(existsSync(new URL(`../src/app/${INDEXNOW_KEY}.txt/route.ts`, import.meta.url))).toBe(
    true,
  );
});
