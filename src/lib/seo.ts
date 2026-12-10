import type { Metadata } from "next";
import { site } from "@/config/site";
import { shareImages } from "@/config/share-images";
import { localeInfo, localize, localizePath, locales, type Locale } from "@/i18n/config";

/**
 * Only production builds may be indexed. Staging, preview and local builds
 * default to noindex so they can never leak into search results.
 */
export function isIndexable(): boolean {
  return process.env.SITE_ENV === "production";
}

/** Absolute production URL for an internal path. Paths use trailing slashes. */
export function absoluteUrl(path: string): string {
  if (!path.startsWith("/") || !path.endsWith("/")) {
    throw new Error(`Internal paths must start and end with "/": ${path}`);
  }
  return new URL(path, site.url).toString();
}

export function robotsDirective(noindex = false): Metadata["robots"] {
  return isIndexable() && !noindex
    ? { index: true, follow: true }
    : { index: false, follow: false };
}

type PageSeo = {
  title: string;
  description: string;
  /** English path; the Arabic page is the same path under /ar/. */
  path: string;
  noindex?: boolean;
  ar?: { title: string; description: string };
};

/**
 * hreflang alternates for a page that exists in every language: English and
 * Arabic for the UAE, with English as the default for other visitors.
 */
export function languageAlternates(path: string): Record<string, string> {
  return {
    ...Object.fromEntries(
      locales.map((l) => [localeInfo[l].hreflang, absoluteUrl(localizePath(path, l))]),
    ),
    "x-default": absoluteUrl(path),
  };
}

/**
 * Metadata for a single page in one language: unique title/description,
 * canonical, hreflang alternates, Open Graph and Twitter card with the page's
 * share image (see src/config/share-images.ts).
 */
export function pageMetadata(page: PageSeo, locale: Locale = "en"): Metadata {
  const { path, noindex = false } = page;
  if (locale === "ar" && !page.ar) throw new Error(`No Arabic title for ${path}`);
  const { title, description } = locale === "ar" && page.ar ? page.ar : page;
  const url = absoluteUrl(localizePath(path, locale));
  const image = shareImages[path] ?? shareImages["/"];
  const images = [{ url: image.file, alt: localize(image, locale).alt, width: 1200, height: 630 }];
  return {
    title,
    description,
    alternates: { canonical: url, languages: languageAlternates(path) },
    openGraph: {
      type: "website",
      url,
      title,
      description,
      siteName: site.name,
      locale: localeInfo[locale].ogLocale,
      alternateLocale: locales.filter((l) => l !== locale).map((l) => localeInfo[l].ogLocale),
      images,
    },
    twitter: { card: "summary_large_image", title, description, images },
    robots: robotsDirective(noindex),
  };
}
