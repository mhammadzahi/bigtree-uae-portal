import type { MetadataRoute } from "next";
import { indexablePages } from "@/config/pages";
import { localizePath, locales } from "@/i18n/config";
import { lastModified } from "@/lib/last-modified";
import { absoluteUrl, languageAlternates } from "@/lib/seo";

/**
 * Generated from the page registry, so every page that ships with metadata is
 * listed automatically, in English and in Arabic. Each entry carries hreflang
 * alternates linking the two languages. lastmod is the date of the last commit
 * that changed the page, and is omitted rather than guessed when git history
 * is unavailable.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  return indexablePages.flatMap((page) =>
    locales.map((locale) => {
      const modified = lastModified(page.path, locale);
      return {
        url: absoluteUrl(localizePath(page.path, locale)),
        alternates: { languages: languageAlternates(page.path) },
        ...(modified && { lastModified: modified }),
      };
    }),
  );
}
