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

const organizationId = `${site.url}/#organization`;
const { contact } = site;

/**
 * Organization entity with consistent name, address and phone (NAP). Every
 * value comes from site config; only confirmed fields are emitted.
 */
export const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": organizationId,
  name: site.organizationName,
  alternateName: site.name,
  url: site.url,
  logo: `${site.url}/images/bigtree-logo.png`,
  description: site.description,
  sameAs: [site.groupWebsite, ...site.social.map((s) => s.href)],
  // Every GCC country, plus its named cities linked to their country.
  areaServed: serviceArea.flatMap((area) => [
    { "@type": "Country", name: area.country },
    ...area.cities.map((city) => ({
      "@type": "City",
      name: city,
      containedInPlace: { "@type": "Country", name: area.country },
    })),
  ]),
  ...(contact.phone && { telephone: contact.phone }),
  ...(contact.email && { email: contact.email }),
  ...(contact.address && {
    address: {
      "@type": "PostalAddress",
      streetAddress: contact.address.street,
      addressLocality: contact.address.locality,
      addressCountry: contact.address.countryCode,
    },
  }),
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "sales",
    areaServed: serviceArea.map((area) => area.code),
    ...(contact.phone && { telephone: contact.phone }),
    ...(contact.email && { email: contact.email }),
  },
};

export const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${site.url}/#website`,
  name: site.name,
  url: site.url,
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
    isPartOf: { "@id": `${site.url}/#website` },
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
  /** Absolute image URL. */
  image: string;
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
    image: [article.image],
    datePublished: article.published,
    dateModified: article.modified ?? article.published,
    inLanguage: localeInfo[locale].hreflang,
    author: { "@id": organizationId },
    publisher: { "@id": organizationId },
    isPartOf: { "@id": `${site.url}/#website` },
  };
}
