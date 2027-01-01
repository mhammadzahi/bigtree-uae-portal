import { serviceArea, site } from "@/config/site";
import { localeInfo, localizePath, locales, type Locale } from "@/i18n/config";
import { absoluteUrl } from "@/lib/seo";

/** Serializes JSON-LD safely for inline <script> use (prevents `</script>` injection). */
export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: serializeJsonLd(data) }}
    />
  );
}

/**
 * BigTree Group as bigtree-group.com publishes it (checked 2027-01-01): the same
 * @id, name, url, logo and alternateName, so both sites describe one company.
 * The description is left out rather than contradicted. The service area is
 * bigtree.ae's: the six GCC countries (confirmed by BigTree, 2027-01-01).
 */
export const groupOrganization = {
  id: "https://bigtree-group.com/#organization",
  url: "https://bigtree-group.com/",
  logo: "https://bigtree-group.com/wp-content/uploads/2025/10/alt-logo-1.png",
  alternateName: "BigTree",
} as const;

const organizationId = groupOrganization.id;
const websiteId = `${site.url}/#website`;
const { contact } = site;

/**
 * The Organization entity: identity and contact facts only, confirmed by
 * BigTree. sameAs lists the profiles linked in the site footer.
 */
export const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": organizationId,
  name: site.organizationName,
  alternateName: groupOrganization.alternateName,
  legalName: site.legalName,
  url: groupOrganization.url,
  logo: { "@type": "ImageObject", url: groupOrganization.logo },
  ...(contact.phone && { telephone: contact.phone }),
  ...(contact.email && { email: contact.email }),
  address: {
    "@type": "PostalAddress",
    streetAddress: "Office 2703A, Floor 27, Single Business Tower, Business Bay",
    addressLocality: "Dubai",
    addressCountry: "AE",
  },
  areaServed: serviceArea.map((area) => ({ "@type": "Country", name: area.country })),
  sameAs: site.social.map((s) => s.href),
};

/** One WebSite node, identical on every page of either language. */
export const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": websiteId,
  name: site.name,
  url: `${site.url}/`,
  inLanguage: locales.map((l) => localeInfo[l].hreflang),
  publisher: { "@id": organizationId },
};

export type FaqItem = { question: string; answer: string };

/** FAQPage schema. Only use it with the same questions rendered visibly on the page. */
export function faqPageJsonLd(items: FaqItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };
}

type CollectionItem = { name: string; description: string; url: string };

/**
 * CollectionPage schema for a hub page: its title, description and the
 * collections it links to, published by the BigTree organization.
 */
export function collectionPageJsonLd(page: {
  /** English path, localized here. */
  path: string;
  title: string;
  description: string;
  items: CollectionItem[];
  locale?: Locale;
}) {
  const locale = page.locale ?? "en";
  const url = absoluteUrl(localizePath(page.path, locale));
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": `${url}#webpage`,
    url,
    name: page.title,
    description: page.description,
    inLanguage: localeInfo[locale].hreflang,
    isPartOf: { "@id": websiteId },
    publisher: { "@id": organizationId },
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: page.items.length,
      itemListElement: page.items.map((item, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: item.name,
        description: item.description,
        url: item.url,
      })),
    },
  };
}

/**
 * Article schema for an Insights guide, authored and published by the BigTree
 * organization (no individual author is invented).
 */
export function articleJsonLd(article: {
  /** English path, localized here. */
  path: string;
  headline: string;
  description: string;
  published: string;
  modified?: string;
  /** Absolute URLs: the article's hero image, then its 1200×630 share image. */
  images: string[];
  locale?: Locale;
}) {
  const locale = article.locale ?? "en";
  const url = absoluteUrl(localizePath(article.path, locale));
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    "@id": `${url}#article`,
    mainEntityOfPage: url,
    headline: article.headline,
    description: article.description,
    image: article.images,
    datePublished: article.published,
    dateModified: article.modified ?? article.published,
    inLanguage: localeInfo[locale].hreflang,
    author: { "@id": organizationId },
    publisher: { "@id": organizationId },
    isPartOf: { "@id": websiteId },
  };
}
