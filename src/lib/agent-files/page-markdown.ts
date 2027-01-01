import type { ReactNode } from "react";
import { homeCopy } from "@/app/(en)/home-copy";
import { collectionsCopy } from "@/app/(en)/collections/copy";
import { commercialFurnitureCopy } from "@/app/(en)/commercial-furniture/copy";
import { contactCopy } from "@/app/(en)/contact/copy";
import { insightsCopy } from "@/app/(en)/insights/copy";
import { materialsCopy } from "@/app/(en)/materials/copy";
import { estimatorCopy } from "@/app/(en)/project-estimator/copy";
import { cadCopy } from "@/app/(en)/resources/cad-3d-models/copy";
import * as briefEn from "@/app/(en)/insights/how-to-brief-a-project-quotation/body-en";
import * as briefAr from "@/app/(en)/insights/how-to-brief-a-project-quotation/body-ar";
import * as fabricsEn from "@/app/(en)/insights/upholstery-fabric-and-leather-types/body-en";
import * as fabricsAr from "@/app/(en)/insights/upholstery-fabric-and-leather-types/body-ar";
import * as outdoorEn from "@/app/(en)/insights/outdoor-furniture-and-lighting/body-en";
import * as outdoorAr from "@/app/(en)/insights/outdoor-furniture-and-lighting/body-ar";
import * as ffeEn from "@/app/(en)/insights/what-is-ffe/body-en";
import * as ffeAr from "@/app/(en)/insights/what-is-ffe/body-ar";
import * as materialsEn from "@/app/(en)/insights/outdoor-furniture-materials/body-en";
import * as materialsAr from "@/app/(en)/insights/outdoor-furniture-materials/body-ar";
import type { CatalogueRange } from "@/config/catalogue";
import { collections, type Collection } from "@/config/collections";
import { furnitureCatalogueUrl, furnitureRanges } from "@/config/furniture";
import { articles, type Article } from "@/config/insights";
import { materialCollections, materialRanges } from "@/config/materials";
import { isLive, pages, type PageEntry } from "@/config/pages";
import { sectors, type Sector } from "@/config/sectors";
import {
  contactHref,
  formattedAddress,
  officeMapUrl,
  quoteHrefFor,
  sectorLinks,
  serviceAreaText,
  serviceCountriesText,
  site,
  whatsappHref,
} from "@/config/site";
import {
  listText,
  localeInfo,
  localize,
  localizePath,
  locales,
  ltr,
  type Locale,
} from "@/i18n/config";
import { ui } from "@/i18n/ui";
import { fileFormats } from "@/lib/cad/options";
import type { FaqItem } from "@/lib/json-ld";
import { lastModified } from "@/lib/last-modified";
import { absoluteUrl, markdownUrl } from "@/lib/seo";
import { articleCopy, formatDate } from "@/components/article-copy";
import { collectionPageCopy } from "@/components/collection-copy";
import { sectorPageCopy } from "@/components/sector-copy";
import {
  blocks,
  bulletList,
  faqMarkdown,
  frontmatter,
  jsxToMarkdown,
  link,
  numberedList,
} from "@/lib/agent-files/markdown";

/**
 * Markdown versions of the indexable pages, for AI assistants and agents.
 * Built from the same copy modules and config as the HTML pages, section by
 * section in the page's order, without navigation, footer, images or scripts.
 * Forms are not reproduced: the Markdown points to the web page instead.
 */

/** Text the Markdown versions add, for the forms they do not reproduce. */
const formNote: Record<Locale, (url: string) => string> = {
  en: (url) => `The form is on the ${link("web page", url)}.`,
  ar: (url) => `النموذج متاح على ${link("صفحة الويب", url)}.`,
};

const { contact } = site;

const pageUrl = (path: string, locale: Locale) => absoluteUrl(localizePath(path, locale));

const absoluteHref = (href: string) => (href.startsWith("/") ? absoluteUrl(href) : href);

/** Phone numbers stay left to right inside Arabic text, as on the pages. */
const number = (value: string | null, locale: Locale) =>
  value && locale === "ar" ? ltr(value) : `${value}`;

/** The quotation and contact links every page leads with and ends on. */
function ctaLinks(locale: Locale, extra: string[] = []): string {
  return bulletList([
    link(ui[locale].quote, absoluteHref(quoteHrefFor(locale))),
    link(ui[locale].sendDetails, pageUrl(contactHref, locale)),
    ...extra,
  ]);
}

function finalCta(heading: string, body: string, locale: Locale, extra: string[] = []): string {
  return blocks(`## ${heading}`, body, ctaLinks(locale, extra));
}

function rangesMarkdown(
  heading: string,
  intro: string,
  allHref: string,
  allLabel: string,
  ranges: CatalogueRange[],
  locale: Locale,
): string {
  const items = ranges
    .map((range) => localize(range, locale))
    .map((range) => `${link(range.title, range.href)}: ${range.items}`);
  return blocks(`## ${heading}`, intro, bulletList(items), link(allLabel, allHref));
}

function sectorsMarkdown(heading: string, intro: string, locale: Locale): string {
  const items = sectorLinks
    .map((entry) => localize(entry, locale))
    .map((sector) => {
      const label = isLive(sector.href)
        ? link(sector.label, pageUrl(sector.href, locale))
        : sector.label;
      return `${label}: ${sector.summary}`;
    });
  return blocks(`## ${heading}`, intro, bulletList(items));
}

const steps = (items: { title: string; body: string }[]) =>
  numberedList(items.map((step) => `**${step.title}**: ${step.body}`));

function home(locale: Locale): string {
  const t = homeCopy[locale];
  const cadPath = pages.cad.path;
  return blocks(
    `# ${t.headline.join(" ")}`,
    t.intro(serviceCountriesText(locale)),
    ctaLinks(locale),
    sectorsMarkdown(t.sectorsHeading, t.sectorsIntro, locale),
    t.tagline.join(" "),
    `## ${t.rangesHeading}`,
    t.rangesIntro,
    bulletList(t.ranges.map((range) => `**${range.title}**: ${range.items}`)),
    `## ${t.processHeading}`,
    steps(t.steps),
    `## ${t.resourcesHeading}`,
    t.resourcesBody,
    isLive(cadPath)
      ? link(t.resourcesCta, pageUrl(cadPath, locale))
      : link(
          t.resourcesWhatsapp,
          whatsappHref(t.cadWhatsappMessage) ?? pageUrl(contactHref, locale),
        ),
    faqMarkdown(
      t.faqHeading,
      t.faq({
        area: serviceAreaText(locale),
        address: formattedAddress(locale),
        whatsapp: number(contact.whatsapp, locale),
        phone: number(contact.phone, locale),
        email: `${contact.email}`,
      }),
    ),
    finalCta(t.finalHeading, t.finalBody, locale),
  );
}

function commercialFurniture(locale: Locale): string {
  const t = commercialFurnitureCopy[locale];
  return blocks(
    `# ${t.headline}`,
    `${t.introBefore} ${link(t.introLink, site.groupWebsite)} ${t.introAfter(serviceCountriesText(locale))}`,
    ctaLinks(locale),
    rangesMarkdown(
      t.rangesHeading,
      t.rangesIntro,
      furnitureCatalogueUrl,
      t.browseAll,
      furnitureRanges,
      locale,
    ),
    sectorsMarkdown(t.sectorsHeading, t.sectorsIntro, locale),
    `## ${t.specHeading}`,
    `### ${t.finishesHeading}`,
    t.finishesBody,
    `### ${t.cadHeading}`,
    t.cadBody,
    link(t.cadCta, pageUrl(pages.cad.path, locale)),
    faqMarkdown(
      t.faqHeading,
      t.faq({ area: serviceAreaText(locale), catalogueUrl: furnitureCatalogueUrl }),
    ),
    finalCta(t.finalHeading, t.finalBody, locale, [
      link(t.estimate, pageUrl(pages.estimator.path, locale)),
    ]),
  );
}

function materials(locale: Locale): string {
  const t = materialsCopy[locale];
  const catalogueHome = `${site.groupWebsite}/`;
  const furniture = pageUrl(pages.commercialFurniture.path, locale);
  return blocks(
    `# ${t.headline}`,
    `${t.introBefore} ${link(t.introLink, site.groupWebsite)} ${t.introAfter(serviceCountriesText(locale))}`,
    ctaLinks(locale),
    rangesMarkdown(
      t.rangesHeading,
      t.rangesIntro,
      catalogueHome,
      t.browseAll,
      materialRanges,
      locale,
    ),
    `## ${t.collectionsHeading}`,
    t.collectionsIntro,
    bulletList(
      materialCollections
        .map((l) => localize(l, locale))
        .map((l) => link(l.label, pageUrl(l.href, locale))),
    ),
    `## ${t.specHeading}`,
    `### ${t.furnitureHeading}`,
    t.furnitureBody,
    link(t.furnitureCta, furniture),
    `### ${t.referencesHeading}`,
    t.referencesBody,
    link(t.referencesCta, pageUrl(pages.contact.path, locale)),
    faqMarkdown(
      t.faqHeading,
      t.faq({ area: serviceAreaText(locale), catalogueUrl: catalogueHome }),
    ),
    finalCta(t.finalHeading, t.finalBody, locale, [link(t.furnitureLink, furniture)]),
  );
}

function sectorPage(entry: Sector, locale: Locale): string {
  const t = sectorPageCopy[locale];
  const sector = localize(entry, locale);
  const related = [
    ...sectorLinks.filter((other) => other.href !== sector.path).map((l) => localize(l, locale)),
    ...sector.related.map((l) => localize(l, locale)),
    { label: t.materials, href: pages.materials.path },
    { label: t.cad, href: pages.cad.path },
  ];
  return blocks(
    `# ${sector.headline}`,
    `${sector.intro} ${t.serves(serviceCountriesText(locale))}`,
    ctaLinks(locale),
    `## ${sector.areasHeading}`,
    ...sector.areas.map((area) => `### ${area.title}\n\n${area.body}`),
    rangesMarkdown(
      t.rangesHeading(sector.label),
      t.rangesIntro,
      furnitureCatalogueUrl,
      t.browseAll,
      sector.ranges,
      locale,
    ),
    `## ${t.moreHeading}`,
    bulletList(sector.more.map((l) => localize(l, locale)).map((l) => link(l.label, l.href))),
    `## ${t.relatedHeading}`,
    bulletList(related.map((l) => link(l.label, pageUrl(l.href, locale)))),
    faqMarkdown(t.faqHeading(sector.label), sector.faq),
    finalCta(t.finalHeading(sector.key), t.finalBody, locale, [
      link(t.estimate, pageUrl(pages.estimator.path, locale)),
    ]),
  );
}

function collectionsHub(locale: Locale): string {
  const t = collectionsCopy[locale];
  const list = collections.map((collection) => localize(collection, locale));
  return blocks(
    `# ${t.headline}`,
    t.intro(serviceCountriesText(locale)),
    ctaLinks(locale),
    `## ${t.listHeading}`,
    bulletList(
      list.map((c) => `${link(c.name, pageUrl(c.path, locale))} (${c.categories}): ${c.summary}`),
    ),
    `## ${t.catalogueHeading}`,
    t.catalogueBody,
    link(t.catalogueCta, `${site.groupWebsite}/`),
    finalCta(t.finalHeading, t.finalBody, locale),
  );
}

function collectionPage(entry: Collection, locale: Locale): string {
  const t = collectionPageCopy[locale];
  const collection = localize(entry, locale);
  const rows = (items: { title: string; body: string }[]) =>
    bulletList(items.map((row) => `**${row.title}**: ${row.body}`));
  const related = [
    { label: t.allCollections, href: pages.collections.path },
    ...collection.related.map((l) => localize(l, locale)),
    { label: t.cad, href: pages.cad.path },
  ];
  return blocks(
    `# ${collection.headline}`,
    `${collection.intro} ${t.serves(serviceCountriesText(locale))}`,
    ctaLinks(locale),
    `## ${t.factsHeading}`,
    rows(collection.facts),
    `## ${t.typesHeading(collection.name)}`,
    rows(collection.types),
    collection.projects && blocks(`## ${t.projectsHeading}`, rows(collection.projects)),
    collection.specify &&
      blocks(
        `## ${t.specifyHeading(collection.name)}`,
        rows(collection.specify.steps),
        `### ${t.confirmHeading}`,
        collection.specify.confirmIntro,
        bulletList(collection.specify.confirm),
      ),
    rangesMarkdown(
      t.samplesHeading,
      t.samplesIntro(collection.name),
      collection.catalogueHref,
      t.viewAll(collection.name),
      collection.samples,
      locale,
    ),
    `## ${t.moreHeading}`,
    bulletList(collection.more.map((l) => localize(l, locale)).map((l) => link(l.label, l.href))),
    `## ${t.relatedHeading}`,
    bulletList(related.map((l) => link(l.label, pageUrl(l.href, locale)))),
    faqMarkdown(t.faqHeading(collection.name), collection.faq),
    finalCta(t.finalHeading(collection.name), t.finalBody, locale, [
      link(t.estimate, pageUrl(pages.estimator.path, locale)),
    ]),
  );
}

function insightsHub(locale: Locale): string {
  const t = insightsCopy[locale];
  const list = articles.map((article) => localize(article, locale));
  return blocks(
    `# ${t.heading}`,
    t.intro(serviceCountriesText(locale)),
    `## ${t.articlesHeading}`,
    ...list.map((article) =>
      blocks(
        `### ${link(article.headline, pageUrl(article.path, locale))}`,
        formatDate(article.published, locale),
        article.summary,
      ),
    ),
    finalCta(t.ctaHeading, t.ctaBody, locale),
  );
}

type ArticleBody = { Body: () => ReactNode; faq?: FaqItem[] };

/** Each guide's body in both languages, from its route folder. */
const articleBodies: Record<string, Record<Locale, ArticleBody>> = {
  "/insights/how-to-brief-a-project-quotation/": { en: briefEn, ar: briefAr },
  "/insights/upholstery-fabric-and-leather-types/": { en: fabricsEn, ar: fabricsAr },
  "/insights/outdoor-furniture-and-lighting/": { en: outdoorEn, ar: outdoorAr },
  "/insights/what-is-ffe/": { en: ffeEn, ar: ffeAr },
  "/insights/outdoor-furniture-materials/": { en: materialsEn, ar: materialsAr },
};

function articlePage(entry: Article, locale: Locale): string | undefined {
  const body = articleBodies[entry.path]?.[locale];
  if (!body) return undefined;
  const t = articleCopy[locale];
  const article = localize(entry, locale);
  // Same rule as the article layout: show an update date only after the publication date.
  const modified = lastModified(article.path, locale)?.slice(0, 10);
  const updated = modified && modified > article.published ? modified : undefined;
  const byline = [
    `${t.byline} ${site.organizationName}`,
    `${t.published} ${formatDate(article.published, locale)}`,
    ...(updated ? [`${t.updated} ${formatDate(updated, locale)}`] : []),
  ].join(" · ");
  const related = [
    ...articles
      .filter((other) => other.path !== article.path)
      .map((other) => localize(other, locale))
      .map((other) => ({ href: other.path, label: other.headline })),
    { href: pages.commercialFurniture.path, label: t.furniture },
    { href: pages.materials.path, label: t.materials },
  ];
  return blocks(
    `# ${article.headline}`,
    article.summary,
    byline,
    jsxToMarkdown(body.Body()),
    body.faq && faqMarkdown(t.questions, body.faq),
    `## ${t.related}`,
    bulletList(related.map((l) => link(l.label, pageUrl(l.href, locale)))),
    finalCta(t.ctaHeading, t.ctaBody, locale),
  );
}

function cad(locale: Locale): string {
  const t = cadCopy[locale];
  const briefGuide = articles.find((a) => a.path === "/insights/how-to-brief-a-project-quotation/");
  return blocks(
    `# ${t.headline}`,
    `${t.introBefore}${link(t.introLink, furnitureCatalogueUrl)}${t.introAfter}`,
    `## ${t.formatsHeading}`,
    bulletList(
      fileFormats.map((f) => `**${f.label}**: ${locale === "ar" ? f.ar.detail : f.detail}`),
    ),
    formNote[locale](pageUrl(pages.cad.path, locale)),
    `## ${t.stepsHeading}`,
    steps(t.steps),
    `## ${t.browseHeading}`,
    t.browseBody,
    bulletList([
      link(t.browseFurniture, pageUrl(pages.commercialFurniture.path, locale)),
      link(t.browseMaterials, pageUrl(pages.materials.path, locale)),
      ...(briefGuide ? [link(t.browseGuide, pageUrl(briefGuide.path, locale))] : []),
    ]),
    faqMarkdown(
      t.faqHeading,
      t.faq({
        formats: listText(
          fileFormats.map((f) => f.label),
          locale,
        ),
        catalogue: site.groupWebsite,
        whatsapp: number(contact.whatsapp, locale),
      }),
    ),
    finalCta(t.finalHeading, t.finalBody, locale),
  );
}

function estimator(locale: Locale): string {
  const t = estimatorCopy[locale];
  return blocks(
    `# ${t.headline}`,
    t.intro,
    formNote[locale](pageUrl(pages.estimator.path, locale)),
    `## ${t.stepsHeading}`,
    steps(t.steps),
  );
}

function contactPage(locale: Locale): string {
  const t = contactCopy[locale];
  const address = formattedAddress(locale);
  const details = [
    contact.whatsapp &&
      `**${t.fastest}**: ${number(contact.whatsapp, locale)} (${link(t.quote, absoluteHref(quoteHrefFor(locale)))})`,
    contact.phone &&
      `**${t.callUs}**: ${link(number(contact.phone, locale), `tel:${contact.phone.replace(/\s/g, "")}`)}`,
    contact.email && `**${t.emailUs}**: ${link(contact.email, `mailto:${contact.email}`)}`,
    address && `**${t.office}**: ${address} (${link(t.directions, officeMapUrl)})`,
  ].filter((item): item is string => Boolean(item));
  return blocks(
    `# ${t.headline}`,
    t.intro,
    bulletList(details),
    formNote[locale](pageUrl(pages.contact.path, locale)),
    `## ${t.nextHeading}`,
    steps(t.steps),
  );
}

/** Builders for each page, keyed by English path. */
const builders: Record<string, (locale: Locale) => string | undefined> = {
  [pages.home.path]: home,
  [pages.commercialFurniture.path]: commercialFurniture,
  [pages.materials.path]: materials,
  [pages.collections.path]: collectionsHub,
  [pages.cad.path]: cad,
  [pages.insights.path]: insightsHub,
  [pages.estimator.path]: estimator,
  [pages.contact.path]: contactPage,
  ...Object.fromEntries(sectors.map((s) => [s.path, (l: Locale) => sectorPage(s, l)])),
  ...Object.fromEntries(collections.map((c) => [c.path, (l: Locale) => collectionPage(c, l)])),
  ...Object.fromEntries(articles.map((a) => [a.path, (l: Locale) => articlePage(a, l)])),
};

/**
 * The page's content as Markdown, starting with its # title. A page added to
 * the registry without a builder still gets its title, description and link.
 */
export function pageMarkdownBody(page: PageEntry, locale: Locale): string {
  const built = builders[page.path]?.(locale);
  if (built) return built;
  const { title, description } = locale === "ar" && page.ar ? page.ar : page;
  return blocks(
    `# ${title}`,
    description,
    link(pageUrl(page.path, locale), pageUrl(page.path, locale)),
  );
}

/** The complete Markdown file for a page: frontmatter, then the page. */
export function pageMarkdownDocument(page: PageEntry, locale: Locale): string {
  const { title, description } = locale === "ar" && page.ar ? page.ar : page;
  const other = locales.find((l) => l !== locale) ?? locale;
  const fields = frontmatter({
    title,
    description,
    url: markdownUrl(page.path, locale),
    canonical: pageUrl(page.path, locale),
    language: localeInfo[locale].hreflang,
    alternate: markdownUrl(page.path, other),
    last_modified: lastModified(page.path, locale),
    author: site.organizationName,
  });
  return `${fields}\n\n${pageMarkdownBody(page, locale)}\n`;
}
