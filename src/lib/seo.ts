import type { Metadata } from "next";
import { site } from "@/config/site";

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
  path: string;
  noindex?: boolean;
};

/**
 * Metadata for a single page: unique title/description, canonical, Open Graph
 * and Twitter card. The share image comes from the app/opengraph-image.png file convention.
 */
export function pageMetadata({ title, description, path, noindex = false }: PageSeo): Metadata {
  const url = absoluteUrl(path);
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      url,
      title,
      description,
      siteName: site.name,
      locale: site.locale,
    },
    twitter: { card: "summary_large_image", title, description },
    robots: robotsDirective(noindex),
  };
}
