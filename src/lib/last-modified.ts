import { execFileSync } from "node:child_process";

/**
 * Content outside a page's own route folder that changes what the page shows.
 * The route folder (or src/app/page.tsx for the homepage) is always included.
 */
const extraSources: Record<string, string[]> = {
  "/commercial-furniture/": ["src/config/furniture.ts", "src/config/catalogue.ts"],
  "/materials/": ["src/config/materials.ts", "src/config/catalogue.ts"],
  "/resources/cad-3d-models/": ["src/lib/cad/"],
  "/commercial-furniture/hotel-furniture-uae/": [
    "src/config/sectors.ts",
    "src/components/sector-page.tsx",
  ],
  "/commercial-furniture/restaurant-seating-uae/": [
    "src/config/sectors.ts",
    "src/components/sector-page.tsx",
  ],
  "/commercial-furniture/office-furniture-uae/": [
    "src/config/sectors.ts",
    "src/components/sector-page.tsx",
  ],
};

/** Source files whose last commit dates a page's content. */
export function pageSources(path: string): string[] {
  const own = path === "/" ? ["src/app/page.tsx"] : [`src/app${path}`];
  // Insights titles, summaries and dates live in the shared config.
  if (path.startsWith("/insights/")) own.push("src/config/insights.ts");
  return [...own, ...(extraSources[path] ?? [])];
}

/**
 * Date of the last commit that changed a page's sources, for the sitemap's
 * lastmod. Undefined when git history isn't available, so the sitemap omits
 * lastmod rather than guess. Production builds run from a git archive and get
 * the history through GIT_DIR, set by the deploy script.
 */
export function lastModified(path: string): string | undefined {
  try {
    const date = execFileSync("git", ["log", "-1", "--format=%cI", "--", ...pageSources(path)], {
      encoding: "utf8",
      stdio: ["ignore", "pipe", "ignore"],
      timeout: 5000,
    }).trim();
    return date || undefined;
  } catch {
    return undefined;
  }
}
