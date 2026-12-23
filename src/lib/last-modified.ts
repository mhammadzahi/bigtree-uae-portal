import { execFileSync } from "node:child_process";
import type { Locale } from "@/i18n/config";

/**
 * Content outside a page's own route folder that changes what the page shows.
 * The route folder (or the route group's page.tsx for the homepage) is always included.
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

/**
 * Source files whose last commit dates a page's content. English routes live in
 * the (en) route group, with the page's shared view and its text in both
 * languages; an Arabic page also counts its own route under app/ar/.
 */
export function pageSources(path: string, locale: Locale = "en"): string[] {
  const own = path === "/" ? ["src/app/(en)/page.tsx"] : [`src/app/(en)${path}`];
  if (path === "/") own.push("src/app/(en)/home-view.tsx", "src/app/(en)/home-copy.ts");
  if (locale === "ar") own.push(path === "/" ? "src/app/ar/page.tsx" : `src/app/ar${path}`);
  // Insights titles, summaries and dates live in the shared config.
  if (path.startsWith("/insights/")) own.push("src/config/insights.ts");
  // A collection's content is its config file; the hub lists every collection.
  if (path === "/collections/") own.push("src/config/collections/");
  else if (path.startsWith("/collections/")) {
    own.push(
      `src/config/collections/${path.split("/")[2]}.ts`,
      "src/components/collection-page.tsx",
      "src/components/collection-copy.ts",
    );
  }
  return [...own, ...(extraSources[path] ?? [])];
}

/**
 * Date of the last commit that changed a page's sources, for the sitemap's
 * lastmod. Undefined when git history isn't available, so the sitemap omits
 * lastmod rather than guess. Production builds run from a git archive and get
 * the history through GIT_DIR, set by the deploy script.
 */
export function lastModified(path: string, locale: Locale = "en"): string | undefined {
  try {
    const sources = pageSources(path, locale);
    const date = execFileSync("git", ["log", "-1", "--format=%cI", "--", ...sources], {
      encoding: "utf8",
      stdio: ["ignore", "pipe", "ignore"],
      timeout: 5000,
    }).trim();
    return date || undefined;
  } catch {
    return undefined;
  }
}
