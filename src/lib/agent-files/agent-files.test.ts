import { readFileSync } from "node:fs";
import { createElement as h, Fragment, type ReactNode } from "react";
import { describe, expect, it } from "vitest";
import { homeCopy } from "@/app/(en)/home-copy";
import { contactCopy } from "@/app/(en)/contact/copy";
import { estimatorCopy } from "@/app/(en)/project-estimator/copy";
import { articles } from "@/config/insights";
import { indexablePages } from "@/config/pages";
import { formattedAddress, sectorLinks, site } from "@/config/site";
import { localizePath, locales } from "@/i18n/config";
import {
  agentsMarkdown,
  aiTxt,
  authMarkdown,
  llmsFullTxt,
  securityTxt,
  sitemapMarkdown,
} from "@/lib/agent-files/files";
import { agentFilePaths, notFoundMarkdown } from "@/lib/agent-files/http";
import { prefersMarkdown } from "@/lib/agent-files/accept";
import { jsxToMarkdown } from "@/lib/agent-files/markdown";
import { pageMarkdownBody, pageMarkdownDocument } from "@/lib/agent-files/page-markdown";
import {
  absoluteUrl,
  markdownPath,
  markdownUrl,
  pageForMarkdownPath,
  pageMetadata,
} from "@/lib/seo";

const llmsTxt = readFileSync(new URL("../../../public/llms.txt", import.meta.url), "utf8");

const agentFiles = {
  "AGENTS.md": agentsMarkdown(),
  "auth.md": authMarkdown(),
  "ai.txt": aiTxt(),
  "security.txt": securityTxt(),
  "sitemap.md": sitemapMarkdown(),
  "llms-full.txt": llmsFullTxt(),
};

const pageFiles = indexablePages.flatMap((page) =>
  locales.map((locale) => ({ page, locale, md: pageMarkdownDocument(page, locale) })),
);

const { contact } = site;
const contactValues = [contact.phone, contact.whatsapp, contact.email, formattedAddress()];

describe("agent files", () => {
  it("state the contact details from the site config", () => {
    for (const name of ["AGENTS.md", "auth.md", "llms-full.txt"] as const) {
      for (const value of contactValues) expect(agentFiles[name], name).toContain(value);
    }
    expect(aiTxt()).toContain(`# Contact: ${contact.email}`);
    expect(securityTxt()).toMatch(new RegExp(`^Contact: mailto:${contact.email}$`, "m"));
  });

  it("tell agents the rules: no prices, no forms without consent, no /api/", () => {
    const agents = agentsMarkdown();
    expect(agents).toContain("Never quote, estimate or imply prices");
    expect(agents).toContain("explicitly ask you to and have reviewed what will be sent");
    expect(agents).toContain("Do not call anything under /api/");
    expect(agents).toContain("receives a reference number");
    expect(agents).toContain(`${site.groupWebsite}/AGENTS.md`);
    for (const path of ["/llms.txt", "/llms-full.txt", "/sitemap.md", "/auth.md"]) {
      expect(agents).toContain(`](https://bigtree.ae${path})`);
    }
    expect(agents).toContain("](https://bigtree.ae/.well-known/security.txt)");
  });

  it("describe the estimator exactly as its page does", () => {
    const { intro, steps } = estimatorCopy.en;
    expect(agentsMarkdown()).toContain(intro);
    for (const step of steps) expect(agentsMarkdown()).toContain(`**${step.title}**: ${step.body}`);
  });

  it("say there is no sign-in, account or agent API", () => {
    expect(authMarkdown()).toContain("Nothing on this site needs a sign-in");
    expect(authMarkdown()).toContain("no agent API, no MCP server and no OAuth");
  });

  it("allow AI training in ai.txt, except private paths", () => {
    expect(aiTxt()).toContain(
      ["User-Agent: *", "Allow: /", "Disallow: /admin/", "Disallow: /api/"].join("\n"),
    );
  });

  it("publish an RFC 9116 security.txt", () => {
    expect(securityTxt()).toMatch(/^Expires: 2027-12-18T00:00:00Z$/m);
    expect(securityTxt()).toMatch(/^Preferred-Languages: en, ar$/m);
    expect(securityTxt()).toMatch(
      /^Canonical: https:\/\/bigtree\.ae\/\.well-known\/security\.txt$/m,
    );
  });

  it("list every indexable page in sitemap.md, in both languages with its Markdown version", () => {
    const sitemap = sitemapMarkdown();
    for (const page of indexablePages) {
      for (const locale of locales) {
        expect(sitemap).toContain(`](${absoluteUrl(localizePath(page.path, locale))})`);
        expect(sitemap).toContain(markdownUrl(page.path, locale));
      }
    }
    expect(sitemap).toContain("https://bigtree.ae/sitemap.xml");
    expect(sitemap).toContain("https://bigtree.ae/llms.txt");
  });

  it("include the full text of every English page and the Arabic URLs in llms-full.txt", () => {
    const full = llmsFullTxt();
    for (const page of indexablePages) {
      expect(full).toContain(`Source: ${absoluteUrl(page.path)}`);
      expect(full).toContain(absoluteUrl(`/ar${page.path}`));
    }
    const faq = homeCopy.en.faq({ area: "", address: "", whatsapp: "", phone: "", email: "" });
    for (const item of faq) expect(full).toContain(item.question);
    for (const article of articles) expect(full).toContain(article.headline);
  });
});

describe("Markdown versions of pages", () => {
  it("map each page path to its .md path, in both languages", () => {
    expect(markdownPath("/", "en")).toBe("/index.md");
    expect(markdownPath("/", "ar")).toBe("/ar/index.md");
    expect(markdownPath("/commercial-furniture/", "en")).toBe("/commercial-furniture.md");
    expect(markdownPath("/insights/how-to-brief-a-project-quotation/", "ar")).toBe(
      "/ar/insights/how-to-brief-a-project-quotation.md",
    );
  });

  it("exist for every indexable page in both languages, and nowhere else", () => {
    for (const { page, locale } of pageFiles) {
      expect(pageForMarkdownPath(markdownPath(page.path, locale))).toEqual({ page, locale });
    }
    expect(pageForMarkdownPath("/no-such-page.md")).toBeUndefined();
    expect(pageForMarkdownPath("/ar.md")).toBeUndefined();
    expect(notFoundMarkdown()).toContain("https://bigtree.ae/sitemap.md");
  });

  it("start with frontmatter linking the page, its canonical URL and its other language", () => {
    for (const { page, locale, md } of pageFiles) {
      const other = locale === "en" ? "ar" : "en";
      const title = locale === "ar" ? page.ar?.title : page.title;
      expect(md.startsWith("---\n"), page.path).toBe(true);
      expect(md).toContain(`title: ${JSON.stringify(title)}\n`);
      expect(md).toContain(`url: "${markdownUrl(page.path, locale)}"\n`);
      expect(md).toContain(`canonical: "${absoluteUrl(localizePath(page.path, locale))}"\n`);
      expect(md).toContain(`language: "${locale === "ar" ? "ar-AE" : "en-AE"}"\n`);
      expect(md).toContain(`alternate: "${markdownUrl(page.path, other)}"\n`);
      expect(md).toContain('author: "BigTree Group"\n');
    }
  });

  it("render each page's content with one # title and its sections", () => {
    for (const { page, locale } of pageFiles) {
      const body = pageMarkdownBody(page, locale);
      expect(body.match(/^# /gm), `${locale} ${page.path}`).toHaveLength(1);
      expect(body, `${locale} ${page.path}`).toMatch(/^## /m);
    }
  });

  it("keep the Arabic text exactly as the copy modules have it", () => {
    const arHome = pageMarkdownBody(indexablePages[0], "ar");
    expect(arHome).toContain(homeCopy.ar.finalBody);
    expect(arHome).toContain(sectorLinks[0].ar.summary);
    const arContact = pageMarkdownDocument(
      indexablePages.find((p) => p.path === "/contact/")!,
      "ar",
    );
    expect(arContact).toContain(contactCopy.ar.intro);
    for (const step of contactCopy.ar.steps) expect(arContact).toContain(step.body);
  });

  it("are linked from each page's head", () => {
    const meta = pageMetadata(indexablePages[1], "ar");
    expect(meta.alternates?.types).toEqual({
      "text/markdown": "https://bigtree.ae/ar/commercial-furniture.md",
    });
    const noindex = pageMetadata({ title: "T", description: "D", path: "/x/", noindex: true });
    expect(noindex.alternates?.types).toBeUndefined();
  });
});

describe("prices", () => {
  // Currency codes and symbols in English and Arabic, and amounts written with them.
  const price =
    /\b(AED|USD|EUR|GBP|SAR|QAR|KWD|BHD|OMR|Dhs?)\b|[$€£]|درهم|ريال|دينار|د\.إ|\d[\d,.]*\s*(k|K)\b/;

  it("never appear in any agent file or Markdown page", () => {
    for (const [name, text] of Object.entries(agentFiles)) expect(text, name).not.toMatch(price);
    for (const { page, locale, md } of pageFiles) {
      expect(md, `${locale} ${page.path}`).not.toMatch(price);
    }
  });
});

describe("llms.txt", () => {
  it("links to every agent file and to the Markdown pattern", () => {
    for (const path of Object.values(agentFilePaths)) {
      if (path === agentFilePaths.agentsLowercase || path === agentFilePaths.llms) continue;
      expect(llmsTxt).toContain(`](https://bigtree.ae${path})`);
    }
    expect(llmsTxt).toContain("](https://bigtree.ae/index.md)");
    expect(llmsTxt).toContain("](https://bigtree.ae/ar/materials.md)");
    expect(llmsTxt.indexOf("## For AI assistants & agents")).toBeLessThan(
      llmsTxt.indexOf("## Optional"),
    );
  });
});

describe("jsxToMarkdown", () => {
  it("converts headings, paragraphs, emphasis, links and lists", () => {
    const Term = ({ href, children }: { href: string; children?: ReactNode }) =>
      h("dt", null, h("a", { href }, children));
    const tree = h(
      Fragment,
      null,
      h(
        "p",
        null,
        "A ",
        h("strong", null, "clear"),
        " brief. See ",
        h("a", { href: "/contact/" }, "contact"),
        ".",
      ),
      h("h2", null, "List"),
      h("ul", null, h("li", null, "One"), h("li", null, "Two")),
      h("dl", null, h(Term, { href: "https://x.test/v/" }, "Velvet"), h("dd", null, "Soft.")),
    );
    expect(jsxToMarkdown(tree)).toBe(
      [
        "A **clear** brief. See [contact](https://bigtree.ae/contact/).",
        "## List",
        "- One\n- Two",
        "- **[Velvet](https://x.test/v/)**: Soft.",
      ].join("\n\n"),
    );
  });

  it("converts a table to a GFM table after its caption", () => {
    const tree = h(
      "div",
      { role: "region" },
      h(
        "table",
        null,
        h("caption", null, "General guidance"),
        h("thead", null, h("tr", null, h("th", null, "Material"), h("th", null, "Use"))),
        h("tbody", null, h("tr", null, h("th", null, "Fabric"), h("td", null, "Seats | sofas"))),
      ),
    );
    expect(jsxToMarkdown(tree)).toBe(
      "General guidance\n\n| Material | Use |\n| --- | --- |\n| Fabric | Seats \\| sofas |",
    );
  });
});

describe("prefersMarkdown", () => {
  it("serves Markdown only when text/markdown ranks above text/html", () => {
    expect(prefersMarkdown("text/markdown")).toBe(true);
    expect(prefersMarkdown("text/markdown, text/html;q=0.9")).toBe(true);
    expect(prefersMarkdown("text/markdown;q=0.9, */*;q=0.1")).toBe(true);
    expect(prefersMarkdown("text/html, text/markdown")).toBe(false);
    expect(prefersMarkdown("text/markdown;q=0.5, text/html")).toBe(false);
    expect(prefersMarkdown("text/plain, text/*;q=0.5")).toBe(false);
    expect(prefersMarkdown("*/*")).toBe(false);
    expect(prefersMarkdown("")).toBe(false);
    // Chrome's default navigation Accept header.
    expect(
      prefersMarkdown(
        "text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,image/apng,*/*;q=0.8",
      ),
    ).toBe(false);
  });
});
