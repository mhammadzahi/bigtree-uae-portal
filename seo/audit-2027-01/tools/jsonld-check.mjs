// Usage: node jsonld-check.mjs <base> [path ...]
// For each page: parses every JSON-LD block, lists the nodes, and checks that
// there are no parse errors, no @id defined twice with different data, that
// every {"@id"} reference resolves on the page (or is the shared Organization),
// and that the WebSite node is identical on every page checked.
const [base, ...args] = process.argv.slice(2);
const paths = args.length
  ? args
  : [
      "/",
      "/ar/",
      "/commercial-furniture/hotel-furniture-uae/",
      "/ar/commercial-furniture/hotel-furniture-uae/",
      "/collections/kan-selection/",
      "/ar/collections/kan-selection/",
      "/insights/what-is-ffe/",
      "/ar/insights/what-is-ffe/",
      "/contact/",
      "/ar/contact/",
    ];
let failures = 0;
const websites = new Set();
const orgs = new Set();
for (const p of paths) {
  const h = await (await fetch(base + p)).text();
  const blocks = [...h.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
  const defined = new Map();
  const refs = new Set();
  const types = [];
  const problems = [];
  const walk = (n, top) => {
    if (Array.isArray(n)) return n.forEach((x) => walk(x, false));
    if (!n || typeof n !== "object") return;
    const keys = Object.keys(n);
    if (n["@id"] && keys.length === 1) refs.add(n["@id"]);
    else if (n["@id"]) {
      const data = JSON.stringify(n);
      if (defined.has(n["@id"]) && defined.get(n["@id"]) !== data)
        problems.push(`conflicting @id ${n["@id"]}`);
      defined.set(n["@id"], data);
    }
    if (top && n["@type"]) types.push(`${n["@type"]}${n["@id"] ? ` ${n["@id"]}` : ""}`);
    if (n["@type"] === "WebSite") websites.add(JSON.stringify(n));
    if (n["@type"] === "Organization") orgs.add(JSON.stringify(n));
    for (const k of keys) if (k !== "@context") walk(n[k], false);
  };
  for (const b of blocks) {
    try {
      walk(JSON.parse(b[1]), true);
    } catch (e) {
      problems.push(`JSON parse error: ${e.message}`);
    }
  }
  for (const r of refs) if (!defined.has(r)) problems.push(`unresolved reference ${r}`);
  for (const t of types)
    if (/Product|Offer|AggregateRating|Review/.test(t)) problems.push(`forbidden type ${t}`);
  failures += problems.length;
  console.log(
    `${problems.length ? "FAIL" : "ok  "} ${p}\n     ${types.join("\n     ")}${problems.length ? `\n     !! ${problems.join("\n     !! ")}` : ""}`,
  );
}
if (websites.size !== 1) {
  failures++;
  console.log(`FAIL WebSite node differs between pages (${websites.size} variants)`);
} else console.log("ok   one identical WebSite node on every page");
if (orgs.size !== 1) {
  failures++;
  console.log(`FAIL Organization node differs between pages (${orgs.size} variants)`);
} else console.log("ok   one identical Organization node on every page");
process.exit(failures ? 1 : 0);
