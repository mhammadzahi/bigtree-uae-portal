import type { MetadataRoute } from "next";
import { indexablePages } from "@/config/pages";
import { lastModified } from "@/lib/last-modified";
import { absoluteUrl } from "@/lib/seo";

/**
 * Generated from the page registry, so every page that ships with metadata is
 * listed automatically. lastmod is the date of the last commit that changed the
 * page, and is omitted rather than guessed when git history is unavailable.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  return indexablePages.map((page) => {
    const modified = lastModified(page.path);
    return { url: absoluteUrl(page.path), ...(modified && { lastModified: modified }) };
  });
}
