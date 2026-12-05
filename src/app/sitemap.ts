import type { MetadataRoute } from "next";
import { indexablePages } from "@/config/pages";
import { absoluteUrl } from "@/lib/seo";

/**
 * Generated from the page registry, so every page that ships with metadata is
 * listed automatically. lastModified is omitted rather than guessed.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  return indexablePages.map((page) => ({ url: absoluteUrl(page.path) }));
}
