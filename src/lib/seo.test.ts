import { readFileSync } from "node:fs";
import { afterEach, describe, expect, it, vi } from "vitest";
import { absoluteUrl, markdownUrl, pageMetadata, robotsDirective } from "@/lib/seo";
import { agentFilePaths } from "@/lib/agent-files/http";
import {
  articleJsonLd,
  collectionPageJsonLd,
  faqPageJsonLd,
  organizationJsonLd,
  serializeJsonLd,
  websiteJsonLd,
} from "@/lib/json-ld";
import { furnitureRanges } from "@/config/furniture";
import { materialRanges } from "@/config/materials";
import { articles } from "@/config/insights";
import { collections } from "@/config/collections";

const catalogueRanges = [...furnitureRanges, ...materialRanges];
import {
  formattedAddress,
  serviceArea,
  serviceAreaText,
  serviceCountriesText,
  site,
  whatsappHref,
} from "@/config/site";
import { indexablePages } from "@/config/pages";
import sitemap from "@/app/sitemap";

const robotsTxt = readFileSync(new URL("../app/robots.txt", import.meta.url), "utf8");
const llmsTxt = readFileSync(new URL("../../public/llms.txt", import.meta.url), "utf8");

afterEach(() => vi.unstubAllEnvs());

describe("absoluteUrl", () => {
  it("always uses the production origin", () => {
    expect(absoluteUrl("/")).toBe("https://bigtree.ae/");
    expect(absoluteUrl("/contact/")).toBe("https://bigtree.ae/contact/");
  });

  it("rejects paths without leading and trailing slashes", () => {
    expect(() => absoluteUrl("contact/")).toThrow();
    expect(() => absoluteUrl("/contact")).toThrow();
  });
});

describe("indexing", () => {
  it("is noindex unless SITE_ENV is production", () => {
    vi.stubEnv("SITE_ENV", "staging");
    expect(robotsDirective()).toEqual({ index: false, follow: false });
  });

  it("is indexable in production, except pages marked noindex", () => {
    vi.stubEnv("SITE_ENV", "production");
    expect(robotsDirective()).toEqual({ index: true, follow: true });
    expect(robotsDirective(true)).toEqual({ index: false, follow: false });
  });
});

describe("robots.txt", () => {
  it("allows crawling, protects private paths and points to the production sitemap", () => {
    expect(robotsTxt).toMatch(/^User-agent: \*$/m);
    expect(robotsTxt).toMatch(/^Allow: \/$/m);
    expect(robotsTxt).not.toMatch(/^Disallow: \/$/m);
    expect(robotsTxt).toMatch(/^Disallow: \/admin\/$/m);
    expect(robotsTxt).toMatch(/^Sitemap: https:\/\/bigtree\.ae\/sitemap\.xml$/m);
    expect(robotsTxt).not.toContain("staging");
  });
});

describe("page registry and sitemap", () => {
  it("lists every registered page in English and Arabic, on the production domain only", () => {
    expect(sitemap().map((entry) => entry.url)).toEqual(
      indexablePages.flatMap((page) => [
        `https://bigtree.ae${page.path}`,
        `https://bigtree.ae/ar${page.path}`,
      ]),
    );
  });

  it("links each sitemap entry to both languages, with English as the default", () => {
    for (const entry of sitemap()) {
      const path = entry.url.replace("https://bigtree.ae", "").replace(/^\/ar\//, "/");
      expect(entry.alternates?.languages).toEqual({
        "en-AE": `https://bigtree.ae${path}`,
        "ar-AE": `https://bigtree.ae/ar${path}`,
        "x-default": `https://bigtree.ae${path}`,
      });
    }
  });

  it("gives every page an Arabic title and description within the same limits", () => {
    const titles = indexablePages.map((page) => page.ar?.title);
    expect(new Set(titles).size).toBe(titles.length);
    for (const page of indexablePages) {
      expect(page.ar, page.path).toBeDefined();
      const { title = "", description = "" } = page.ar ?? {};
      const fullTitle = page.path === "/" ? title : `${title} | BigTree UAE`;
      expect(fullTitle.length, title).toBeLessThanOrEqual(60);
      expect(description.length, description).toBeGreaterThanOrEqual(70);
      expect(description.length, description).toBeLessThanOrEqual(160);
    }
  });

  it("gives every page a unique title and a description of search-friendly length", () => {
    const titles = indexablePages.map((page) => page.title);
    expect(new Set(titles).size).toBe(titles.length);
    for (const page of indexablePages) {
      // The layout appends " | BigTree UAE" to every page title except the homepage's.
      const fullTitle = page.path === "/" ? page.title : `${page.title} | BigTree UAE`;
      expect(fullTitle.length).toBeLessThanOrEqual(60);
      expect(page.description.length).toBeGreaterThanOrEqual(70);
      expect(page.description.length).toBeLessThanOrEqual(160);
    }
  });
});

describe("pageMetadata", () => {
  it("sets canonical, Open Graph and Twitter card on the production domain", () => {
    const meta = pageMetadata({ title: "T", description: "D", path: "/contact/" });
    expect(meta.alternates?.canonical).toBe("https://bigtree.ae/contact/");
    expect(meta.openGraph?.url).toBe("https://bigtree.ae/contact/");
    expect(meta.twitter).toMatchObject({ card: "summary_large_image", title: "T" });
  });
});

describe("llms.txt", () => {
  it("states the same contact details as the site config", () => {
    for (const value of [
      site.contact.phone,
      site.contact.whatsapp,
      site.contact.email,
      formattedAddress(),
    ]) {
      expect(llmsTxt).toContain(value);
    }
  });

  it("lists the same GCC countries and cities as the site config", () => {
    for (const area of serviceArea) {
      expect(llmsTxt).toContain(`- ${area.country}: ${area.cities.join(", ")}`);
    }
  });

  it("lists every furniture and material range with its catalogue link", () => {
    for (const range of catalogueRanges) {
      expect(llmsTxt).toContain(`- [${range.title}](${range.href}): ${range.items.toLowerCase()}`);
    }
  });

  it("lists every collection with its page and the catalogue listing of every product", () => {
    for (const c of collections) {
      expect(llmsTxt).toContain(
        `- [${c.name}](${absoluteUrl(c.path)}): ${c.summary} Every product: ${c.catalogueHref}`,
      );
    }
  });

  it("lists every indexable page", () => {
    for (const page of indexablePages) expect(llmsTxt).toContain(`](${absoluteUrl(page.path)})`);
    // Arabic versions, listed under their Arabic titles.
    for (const page of indexablePages) {
      const title = page.ar?.title.replace(" | BigTree UAE", "");
      expect(llmsTxt).toContain(`- [${title}](${absoluteUrl(`/ar${page.path}`)}):`);
    }
  });

  it("lists every Insights article", () => {
    for (const article of articles) {
      expect(llmsTxt).toContain(`- [${article.headline}](${absoluteUrl(article.path)}):`);
    }
  });

  it("links only to pages that exist", () => {
    const internal = [...llmsTxt.matchAll(/\]\((https:\/\/bigtree\.ae[^)]*)\)/g)].map((m) => m[1]);
    const known = [
      ...indexablePages.flatMap((page) => [
        absoluteUrl(page.path),
        absoluteUrl(`/ar${page.path}`),
        markdownUrl(page.path, "en"),
        markdownUrl(page.path, "ar"),
      ]),
      ...Object.values(agentFilePaths).map((path) => `https://bigtree.ae${path}`),
    ];
    expect(internal.length).toBeGreaterThan(0);
    for (const url of internal) expect(known).toContain(url);
  });
});

describe("structured data", () => {
  it("builds a CollectionPage that lists each range", () => {
    const data = collectionPageJsonLd({
      path: "/commercial-furniture/",
      title: "T",
      description: "D",
      items: [{ name: "Sofas", description: "Sofas", url: "https://bigtree-group.com/x/" }],
    });
    expect(data.url).toBe("https://bigtree.ae/commercial-furniture/");
    expect(data.mainEntity.itemListElement[0]).toMatchObject({ position: 1, name: "Sofas" });
  });

  it("builds Article schema published by the organization, with a modified date", () => {
    const data = articleJsonLd({
      path: "/insights/x/",
      headline: "H",
      description: "D",
      published: "2026-12-08",
      images: ["https://bigtree.ae/i.webp", "https://bigtree.ae/images/og/x.jpg"],
    });
    expect(data.mainEntityOfPage).toBe("https://bigtree.ae/insights/x/");
    expect(data.dateModified).toBe("2026-12-08");
    expect(data.image).toEqual(["https://bigtree.ae/i.webp", "https://bigtree.ae/images/og/x.jpg"]);
    expect(data.author).toEqual({ "@id": "https://bigtree-group.com/#organization" });
    expect(data.publisher).toEqual({ "@id": "https://bigtree-group.com/#organization" });
    expect(data.isPartOf).toEqual({ "@id": "https://bigtree.ae/#website" });
  });

  it("links every furniture and material range to the BigTree catalogue", () => {
    for (const range of catalogueRanges) {
      expect(range.href.startsWith(`${site.groupWebsite}/product-category/`)).toBe(true);
      expect(range.alt.length).toBeGreaterThan(10);
    }
  });

  it("builds FAQPage questions and answers", () => {
    expect(faqPageJsonLd([{ question: "Q?", answer: "A." }])).toEqual({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: [
        { "@type": "Question", name: "Q?", acceptedAnswer: { "@type": "Answer", text: "A." } },
      ],
    });
  });

  it("shares bigtree-group.com's Organization @id, name, url and logo", () => {
    expect(organizationJsonLd).toMatchObject({
      "@id": "https://bigtree-group.com/#organization",
      name: "BigTree Group",
      alternateName: "BigTree",
      legalName: "BigTree Furniture LLC",
      url: "https://bigtree-group.com/",
      logo: {
        "@type": "ImageObject",
        url: "https://bigtree-group.com/wp-content/uploads/2025/10/alt-logo-1.png",
      },
      telephone: "+971 4 341 3334",
      email: "info@bigtree-group.com",
    });
  });

  it("serves exactly the six GCC countries", () => {
    expect(organizationJsonLd.areaServed).toEqual(
      ["United Arab Emirates", "Saudi Arabia", "Qatar", "Kuwait", "Bahrain", "Oman"].map(
        (name) => ({ "@type": "Country", name }),
      ),
    );
    expect(organizationJsonLd.areaServed.map((a) => a.name)).toEqual(
      serviceArea.map((area) => area.country),
    );
  });

  it("leaves out facts that would contradict bigtree-group.com's entity", () => {
    expect(organizationJsonLd).not.toHaveProperty("description");
    expect(organizationJsonLd).not.toHaveProperty("contactPoint");
  });

  it("lists only the social profiles linked in the footer as sameAs", () => {
    expect(organizationJsonLd.sameAs).toEqual(site.social.map((s) => s.href));
    expect(organizationJsonLd.sameAs).not.toContain(site.groupWebsite);
  });

  it("describes one WebSite, published by the shared Organization, in both languages", () => {
    expect(websiteJsonLd).toEqual({
      "@context": "https://schema.org",
      "@type": "WebSite",
      "@id": "https://bigtree.ae/#website",
      name: "BigTree UAE",
      url: "https://bigtree.ae/",
      inLanguage: ["en-AE", "ar-AE"],
      publisher: { "@id": "https://bigtree-group.com/#organization" },
    });
  });

  it("writes the service area as a readable sentence", () => {
    expect(serviceCountriesText()).toBe(
      "United Arab Emirates, Saudi Arabia, Qatar, Kuwait, Bahrain and Oman",
    );
    expect(serviceAreaText()).toBe(
      "United Arab Emirates (Dubai, Abu Dhabi and Sharjah), Saudi Arabia (Riyadh, Jeddah and Dammam), Qatar (Doha), Kuwait (Kuwait City), Bahrain (Manama) and Oman (Muscat)",
    );
  });

  it("describes the organization with a UAE postal address", () => {
    expect(organizationJsonLd).toMatchObject({
      "@type": "Organization",
      telephone: site.contact.phone,
      address: {
        "@type": "PostalAddress",
        streetAddress: "Office 2703A, Floor 27, Single Business Tower, Business Bay",
        addressLocality: "Dubai",
        addressCountry: "AE",
      },
    });
  });

  it("escapes < in JSON-LD to prevent script injection", () => {
    const out = serializeJsonLd({ name: "</script><script>alert(1)</script>" });
    expect(out).not.toContain("<");
  });
});

describe("whatsappHref", () => {
  it("builds a wa.me link from the displayed number, with an encoded message", () => {
    expect(whatsappHref()).toBe("https://wa.me/971527274926");
    expect(whatsappHref("Hello BigTree")).toBe("https://wa.me/971527274926?text=Hello%20BigTree");
    expect(whatsappHref("A & B\nC+D")).toBe("https://wa.me/971527274926?text=A%20%26%20B%0AC%2BD");
  });
});
