// Lighthouse runner for bigtree.ae. Usage:
//   node seo/lighthouse/run-lighthouse.mjs <base> <out.csv> [live]
// Pass 1 runs every sitemap URL once (mobile + desktop). Pass 2 adds two more runs
// for one page per template and for every page below target, and reports medians.
// GTM, GA4 and Clarity scripts load as normal (their cost counts), but their
// collect endpoints are blocked so test runs send no analytics hits.
import { execFileSync } from "node:child_process";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const [base, outCsv, mode] = process.argv.slice(2);
const reports = join(process.env.LH_REPORTS ?? "/tmp", "lh-reports");
mkdirSync(reports, { recursive: true });
const BLOCK = ["*/g/collect*", "*clarity.ms/collect*", "*google-analytics.com/collect*"];
const TEMPLATES = [
  "/",
  "/collections/",
  "/commercial-furniture/hotel-furniture-uae/",
  "/collections/kan-selection/",
  "/insights/what-is-ffe/",
  "/project-estimator/",
  "/contact/",
  "/resources/cad-3d-models/",
  "/ar/",
  "/ar/insights/what-is-ffe/",
];
const LIVE = ["/", "/ar/collections/kan-selection/", "/insights/what-is-ffe/"];

// The sitemap of the build under test, so new pages are included (its <loc>s use the production host).
const sitemap = await (await fetch(mode === "live" ? "https://bigtree.ae/sitemap.xml" : `${base}/sitemap.xml`)).text();
const paths =
  mode === "live" ? LIVE : [...sitemap.matchAll(/<loc>https:\/\/bigtree\.ae([^<]*)<\/loc>/g)].map((m) => m[1]);

const AUDITS = ["largest-contentful-paint", "cumulative-layout-shift", "total-blocking-time", "first-contentful-paint", "speed-index"];
function run(path, ff, i) {
  const file = join(reports, `${ff}${path.replaceAll("/", "_") || "_"}-${mode ?? "local"}-${i}.json`);
  const args = [
    base + path,
    "--quiet",
    "--output=json",
    `--output-path=${file}`,
    "--only-categories=performance,accessibility,best-practices,seo",
    "--chrome-flags=--headless=new --no-sandbox",
    ...BLOCK.map((p) => `--blocked-url-patterns=${p}`),
  ];
  if (ff === "desktop") args.push("--preset=desktop");
  try {
    execFileSync("lighthouse", args, { stdio: "ignore", timeout: 180000 });
  } catch {
    /* scores read below; a failed run shows as missing */
  }
  const r = JSON.parse(readFileSync(file, "utf8"));
  const c = r.categories;
  const failing = Object.values(r.audits)
    .filter((a) => a.score !== null && a.score < 0.9 && a.scoreDisplayMode !== "informative" && a.scoreDisplayMode !== "manual" && a.scoreDisplayMode !== "notApplicable")
    .map((a) => a.id);
  return {
    perf: Math.round(c.performance.score * 100),
    a11y: Math.round(c.accessibility.score * 100),
    bp: Math.round(c["best-practices"].score * 100),
    seo: Math.round(c.seo.score * 100),
    m: AUDITS.map((id) => r.audits[id]?.numericValue ?? NaN),
    failing,
  };
}
const belowTarget = (ff, s) => s.a11y < 100 || s.bp < 100 || s.seo < 100 || s.perf < (ff === "mobile" ? 95 : 98);
const median = (xs) => [...xs].sort((a, b) => a - b)[Math.floor(xs.length / 2)];

const rows = [];
for (const path of paths)
  for (const ff of ["mobile", "desktop"]) {
    const first = run(path, ff, 1);
    const runs = [first];
    if (mode === "live" || TEMPLATES.includes(path) || belowTarget(ff, first)) runs.push(run(path, ff, 2), run(path, ff, 3));
    const pick = (k) => median(runs.map((r) => r[k]));
    const row = {
      path,
      ff,
      runs: runs.length,
      perf: pick("perf"),
      a11y: pick("a11y"),
      bp: pick("bp"),
      seo: pick("seo"),
      lcp: Math.round(median(runs.map((r) => r.m[0]))),
      cls: median(runs.map((r) => r.m[1])).toFixed(3),
      tbt: Math.round(median(runs.map((r) => r.m[2]))),
      fcp: Math.round(median(runs.map((r) => r.m[3]))),
      si: Math.round(median(runs.map((r) => r.m[4]))),
      failing: [...new Set(runs.flatMap((r) => r.failing))].join(" "),
    };
    rows.push(row);
    console.log(Object.values(row).join(" | "));
  }
const head = "source,url,form_factor,runs,performance,accessibility,best_practices,seo,lcp_ms,cls,tbt_ms,fcp_ms,si_ms,audits_below_0.9";
writeFileSync(
  outCsv,
  [head, ...rows.map((r) => [mode === "live" ? "live" : "local-prod-build", base + r.path, r.ff, r.runs, r.perf, r.a11y, r.bp, r.seo, r.lcp, r.cls, r.tbt, r.fcp, r.si, `"${r.failing}"`].join(","))].join("\n") + "\n",
);
