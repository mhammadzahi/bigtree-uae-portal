// Usage: node freeze-snapshot.mjs <base> <out.json>
// Records, per page: status, title, description, canonical, H1s, visible body text and internal links.
import { writeFileSync } from "node:fs";
const [base, out] = process.argv.slice(2);
const sm = await (await fetch(`${base}/sitemap.xml`)).text();
const paths = [...sm.matchAll(/<loc>https:\/\/bigtree\.ae([^<]*)<\/loc>/g)].map((m) => m[1]);
paths.push("/contact/thank-you/", "/ar/contact/thank-you/");
const dec = (s) =>
  s
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#x27;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&nbsp;/g, " ");
const snap = { urls: paths, pages: {} };
for (const p of paths) {
  const res = await fetch(base + p);
  const h = await res.text();
  const head = h.split("</head>")[0];
  const body = h.slice(h.indexOf("<body"));
  const visible = dec(
    body
      .replace(/<script[\s\S]*?<\/script>/g, " ")
      .replace(/<style[\s\S]*?<\/style>/g, " ")
      .replace(/<template[\s\S]*?<\/template>/g, " ")
      .replace(/<[^>]+>/g, " "),
  )
    .replace(/\s+/g, " ")
    .trim();
  snap.pages[p] = {
    status: res.status,
    title: dec(head.match(/<title>([\s\S]*?)<\/title>/)?.[1] ?? ""),
    description: dec(head.match(/<meta name="description" content="([^"]*)"/)?.[1] ?? ""),
    canonical: head.match(/<link rel="canonical" href="([^"]*)"/)?.[1] ?? "",
    h1: [...body.matchAll(/<h1[^>]*>([\s\S]*?)<\/h1>/g)].map((x) =>
      dec(x[1].replace(/<[^>]+>/g, "")).trim(),
    ),
    links: [...body.matchAll(/<a [^>]*href="([^"]*)"/g)].map((x) => dec(x[1])),
    visible,
  };
}
writeFileSync(out, JSON.stringify(snap, null, 1));
console.log(`snapshot of ${paths.length} pages`);
