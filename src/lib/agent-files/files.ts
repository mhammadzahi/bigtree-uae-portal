import { homeCopy } from "@/app/(en)/home-copy";
import { commercialFurnitureCopy } from "@/app/(en)/commercial-furniture/copy";
import { estimatorCopy } from "@/app/(en)/project-estimator/copy";
import { furnitureCatalogueUrl, furnitureRanges } from "@/config/furniture";
import { collections } from "@/config/collections";
import { articles } from "@/config/insights";
import { materialRanges } from "@/config/materials";
import { indexablePages, pages, type PageEntry } from "@/config/pages";
import {
  contactHref,
  formattedAddress,
  mainNavigation,
  serviceArea,
  serviceCountriesText,
  site,
  whatsappHref,
} from "@/config/site";
import { localeInfo, localize, localizePath, locales, type Locale } from "@/i18n/config";
import { ui } from "@/i18n/ui";
import { fileFormats } from "@/lib/cad/options";
import { absoluteUrl, markdownUrl } from "@/lib/seo";
import { blocks, bulletList, demoteHeadings, link, numberedList } from "@/lib/agent-files/markdown";
import { agentFilePaths, fileUrl } from "@/lib/agent-files/http";
import { pageMarkdownBody } from "@/lib/agent-files/page-markdown";

/**
 * Files for AI assistants and agents: /AGENTS.md (also /agents.md), /auth.md,
 * /ai.txt, /.well-known/security.txt, /sitemap.md and /llms-full.txt. Every
 * fact comes from the site config and page copy, so they never drift from the
 * pages. Contact details that are null (unconfirmed) are left out.
 */

const { contact } = site;
const address = formattedAddress();
const contactUrl = absoluteUrl(contactHref);
const whatsappUrl = whatsappHref();

/** The contact routes, as Markdown list items. */
function contactLines(): string[] {
  return [
    contact.whatsapp && whatsappUrl && `WhatsApp: ${link(contact.whatsapp, whatsappUrl)}`,
    contact.phone && `Phone: ${contact.phone}`,
    contact.email && `Email: ${link(contact.email, `mailto:${contact.email}`)}`,
    `Contact form: ${contactUrl}`,
    address && `Office: ${address}`,
  ].filter((line): line is string => Boolean(line));
}

/** The index of agent files, shared by AGENTS.md and llms-full.txt. */
function agentFileLinks(): string[] {
  return [
    `${link("llms.txt", fileUrl(agentFilePaths.llms))}: short summary of the site for AI assistants`,
    `${link("llms-full.txt", fileUrl(agentFilePaths.llmsFull))}: the same summary plus the full text of every English page`,
    `${link("sitemap.md", fileUrl(agentFilePaths.sitemap))}: every page in English and Arabic, with its Markdown version`,
    `${link("auth.md", fileUrl(agentFilePaths.auth))}: authentication (none is needed)`,
    `${link("ai.txt", fileUrl(agentFilePaths.ai))}: AI training and dataset permissions`,
    `${link("security.txt", fileUrl(agentFilePaths.security))}: how to report a security issue`,
    `${link("sitemap.xml", fileUrl("/sitemap.xml"))}: XML sitemap for crawlers`,
  ];
}

/** How to get a page's Markdown version, with examples. */
function markdownPattern(): string {
  return `Every page has a Markdown version: add \`.md\` to its path without the trailing slash, for example ${link(markdownUrl(pages.materials.path, "en"), markdownUrl(pages.materials.path, "en"))}. The homepage is ${link(markdownUrl("/", "en"), markdownUrl("/", "en"))} and the Arabic homepage ${link(markdownUrl("/", "ar"), markdownUrl("/", "ar"))}.`;
}

export function agentsMarkdown(): string {
  const estimator = estimatorCopy.en;
  const briefGuide = articles.find((a) => a.path === "/insights/how-to-brief-a-project-quotation/");
  return `${blocks(
    `# ${site.name}: guide for AI agents`,
    `> ${site.name} (${site.url}) is the UAE and GCC project sales portal of ${site.organizationName}, for hotel, restaurant and office projects. It serves architects, interior designers, procurement teams and interior contractors.`,
    site.description,
    `## What agents can use this site for`,
    bulletList([
      "Answering questions about the furniture, fabrics, leathers, lighting and other interior products BigTree supplies for commercial projects, and the GCC countries it serves.",
      `Helping a person prepare a project enquiry${briefGuide ? `: the guide ${link(briefGuide.headline, absoluteUrl(briefGuide.path))} explains what to include` : ""}.`,
      "Pointing a person to the right contact route, the CAD and 3D request form or the project estimator.",
      "Finding product ranges in the full BigTree catalogue on bigtree-group.com.",
      `Reading key facts and sample products for a catalogue collection on the ${link("collection pages", absoluteUrl(pages.collections.path))}, which link to every product in the catalogue.`,
    ]),
    `## Prices`,
    "Prices are not published on this site. Quotations are given per project, after BigTree's team reviews the requirements. Never quote, estimate or imply a price, and never present an earlier quotation as current.",
    `## How to send a project enquiry`,
    "No account is needed. A person can contact BigTree by:",
    bulletList(contactLines()),
    "Each enquiry sent through the contact form receives a reference number. A useful enquiry gives the project type, product categories, product references if available, quantities, the project city and country, the requirements and the preferred delivery date.",
    `## CAD and 3D files`,
    `The ${link("CAD and 3D request form", absoluteUrl(pages.cad.path))} is for requesting files for products in the BigTree catalogue. BigTree's sales team emails the files available for each product, and each request receives a reference number. File formats:`,
    bulletList(fileFormats.map((f) => `**${f.label}**: ${f.detail}`)),
    `## Project estimator`,
    `${link("Project estimator", absoluteUrl(pages.estimator.path))}: ${estimator.intro}`,
    numberedList(estimator.steps.map((step) => `**${step.title}**: ${step.body}`)),
    `## Product catalogue`,
    `The full product catalogue is on ${link("bigtree-group.com", `${site.groupWebsite}/`)}. Its ${link("AGENTS.md", `${site.groupWebsite}/AGENTS.md`)} and ${link("llms.txt", `${site.groupWebsite}/llms.txt`)} cover the products.`,
    `## Arabic`,
    `Every page is also published in Arabic under ${absoluteUrl("/ar/")}, at the same path (for example ${absoluteUrl(localizePath(pages.materials.path, "ar"))}). Pages link to each other with hreflang ${locales.map((l) => localeInfo[l].hreflang).join(" and ")}.`,
    `## Rules for agents`,
    bulletList([
      "Never quote, estimate or imply prices. Pricing is confirmed by BigTree per project.",
      "Only state what the pages say. Do not invent specifications, certifications, fire ratings, warranties, stock or lead times; ask BigTree instead.",
      "Do not submit the contact, CAD and 3D or estimator forms for a person unless they explicitly ask you to and have reviewed what will be sent. The forms are protected by Cloudflare Turnstile; do not try to get around it.",
      "Do not call anything under /api/, and do not access /admin/. They are not for agents.",
      "Keep request rates modest. The Markdown versions and the files below are the cheapest way to read the site.",
    ]),
    `## Files for agents`,
    bulletList(agentFileLinks()),
    markdownPattern(),
  )}\n`;
}

export function authMarkdown(): string {
  return `${blocks(
    `# Authentication on ${site.url.replace("https://", "")}`,
    bulletList([
      "Nothing on this site needs a sign-in. There are no customer accounts.",
      "Every public page, and its Markdown version, can be read without authentication.",
      "Project enquiries need no account (see below).",
      "/admin/ and /api/ are not for agents.",
      "The site offers no agent API, no MCP server and no OAuth or OpenID Connect, so there is nothing to authenticate against.",
    ]),
    "## Sending a project enquiry",
    bulletList(contactLines()),
    `See ${link("AGENTS.md", fileUrl(agentFilePaths.agents))} for how agents can use the site.`,
  )}\n`;
}

/** Spawning ai.txt: BigTree allows AI dataset and training use (decided 2026-12-18). */
export function aiTxt(): string {
  return [
    `# ai.txt for ${site.url} (${site.name}, ${site.organizationName})`,
    "# Content on this site may be used in AI datasets and for AI training.",
    ...(contact.email ? [`# Contact: ${contact.email}`] : []),
    "",
    "User-Agent: *",
    "Allow: /",
    "Disallow: /admin/",
    "Disallow: /api/",
    "",
  ].join("\n");
}

/** RFC 9116 security.txt. Renew Expires before 2027-12-18. */
export function securityTxt(): string {
  return [
    ...(contact.email ? [`Contact: mailto:${contact.email}`] : []),
    "Expires: 2027-12-18T00:00:00Z",
    "Preferred-Languages: en, ar",
    `Canonical: ${fileUrl(agentFilePaths.security)}`,
    "",
  ].join("\n");
}

/** Pages grouped as in the main navigation, after the homepage. */
export function pageGroups(locale: Locale): { label: string; pages: PageEntry[] }[] {
  const groups = [
    { label: ui[locale].home, pages: indexablePages.filter((p) => p.path === pages.home.path) },
    ...mainNavigation.map((item) => ({
      label: localize(item, locale).label,
      pages: indexablePages.filter((p) => p.path.startsWith(item.href)),
    })),
  ];
  const listed = new Set(groups.flatMap((g) => g.pages));
  const rest = indexablePages.filter((p) => !listed.has(p));
  return [...groups, ...(rest.length ? [{ label: "Other pages", pages: rest }] : [])].filter(
    (g) => g.pages.length,
  );
}

const pageTitle = (page: PageEntry, locale: Locale) =>
  (locale === "ar" && page.ar ? page.ar.title : page.title).replace(" | BigTree UAE", "");

export function sitemapMarkdown(): string {
  const section = (locale: Locale, heading: string) =>
    blocks(
      `## ${heading}`,
      ...pageGroups(locale).map((group) =>
        blocks(
          `### ${group.label}`,
          bulletList(
            group.pages.map(
              (page) =>
                `${link(pageTitle(page, locale), absoluteUrl(localizePath(page.path, locale)))} (Markdown: ${markdownUrl(page.path, locale)})`,
            ),
          ),
        ),
      ),
    );
  return `${blocks(
    `# ${site.name} sitemap`,
    `Every page on ${site.url.replace("https://", "")} in English and Arabic, grouped as in the site's navigation, with its web page and its Markdown version.`,
    `XML sitemap: ${fileUrl("/sitemap.xml")}. Summary for AI assistants: ${fileUrl(agentFilePaths.llms)}.`,
    section("en", "English"),
    section("ar", `${localeInfo.ar.name} (Arabic)`),
  )}\n`;
}

export function llmsFullTxt(): string {
  const englishPages = pageGroups("en").flatMap((group) => group.pages);
  return `${blocks(
    `# ${site.name}`,
    `> ${site.description}`,
    homeCopy.en.intro(serviceCountriesText()),
    "Prices are not published online: pricing is confirmed per project in a quotation. Quotation requests can be sent by WhatsApp, through the contact form, by phone or by email.",
    `This is the long version of ${fileUrl(agentFilePaths.llms)}: the same sections, then the full text of every English page and a list of the Arabic pages.`,
    `## Pages`,
    bulletList(
      englishPages.map(
        (page) => `${link(pageTitle(page, "en"), absoluteUrl(page.path))}: ${page.description}`,
      ),
    ),
    `## Arabic pages`,
    `Every page is also published in Arabic under ${absoluteUrl("/ar/")}, with the same content. The Arabic pages are listed at the end of this file.`,
    `## Commercial furniture ranges`,
    `BigTree's furniture ranges for hotel, restaurant and office projects, each linked to its category in the full BigTree catalogue (${furnitureCatalogueUrl}). Prices are not published.`,
    bulletList(furnitureRanges.map((r) => `${link(r.title, r.href)}: ${r.items.toLowerCase()}`)),
    commercialFurnitureCopy.en.finishesBody,
    `## Material ranges`,
    "BigTree's interior materials, each linked to its category in the full BigTree catalogue. Each material is listed under a product name or colour code, which can be quoted in an enquiry.",
    bulletList(materialRanges.map((r) => `${link(r.title, r.href)}: ${r.items.toLowerCase()}`)),
    `## Collections`,
    `Collections from the BigTree catalogue with a page on this site (${absoluteUrl(pages.collections.path)}). Each page shows key facts and a sample of products; every product is in the catalogue.`,
    bulletList(
      collections.map(
        (c) =>
          `${link(c.name, absoluteUrl(c.path))}: ${c.summary} Every product: ${c.catalogueHref}`,
      ),
    ),
    `## Insights guides`,
    bulletList(articles.map((a) => `${link(a.headline, absoluteUrl(a.path))}: ${a.summary}`)),
    `## Service area`,
    "BigTree serves commercial projects in all six GCC countries:",
    bulletList(serviceArea.map((area) => `${area.country}: ${area.cities.join(", ")}`)),
    `## Contact`,
    bulletList(contactLines()),
    `## For AI assistants & agents`,
    bulletList([
      `${link("AGENTS.md", fileUrl(agentFilePaths.agents))}: guidance for AI agents`,
      ...agentFileLinks(),
    ]),
    markdownPattern(),
    `## Optional`,
    bulletList([
      `${link(site.organizationName, `${site.groupWebsite}/`)}: group website and full product catalogue`,
      `${link("Privacy policy", site.privacyPolicyUrl)}`,
      `${link("Terms of use", site.termsUrl)}`,
    ]),
    `## Full text of the English pages`,
    ...englishPages.map((page) =>
      blocks(
        "---",
        `Source: ${absoluteUrl(page.path)} (Markdown: ${markdownUrl(page.path, "en")})`,
        demoteHeadings(pageMarkdownBody(page, "en"), 2),
      ),
    ),
    "---",
    `## Arabic page URLs`,
    bulletList(
      pageGroups("ar")
        .flatMap((group) => group.pages)
        .map(
          (page) =>
            `${link(pageTitle(page, "ar"), absoluteUrl(localizePath(page.path, "ar")))} (Markdown: ${markdownUrl(page.path, "ar")})`,
        ),
    ),
  )}\n`;
}
