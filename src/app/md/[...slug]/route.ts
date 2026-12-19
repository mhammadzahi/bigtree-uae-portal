import { indexablePages } from "@/config/pages";
import { localizePath, locales } from "@/i18n/config";
import { agentFileResponse, notFoundMarkdown } from "@/lib/agent-files/http";
import { pageMarkdownDocument } from "@/lib/agent-files/page-markdown";
import { absoluteUrl, markdownPath, pageForMarkdownPath } from "@/lib/seo";

/**
 * Markdown versions of the pages, prerendered for every page in the registry
 * in both languages. src/proxy.ts sends /materials.md to /md/materials/,
 * /ar/index.md to /md/ar/index/ and so on (through the beforeFiles rewrite in
 * next.config.ts), and answers other paths itself, so unknown paths never
 * reach (and are never cached by) this route.
 */
export function generateStaticParams() {
  return indexablePages.flatMap((page) =>
    locales.map((locale) => ({
      slug: markdownPath(page.path, locale).slice(1, -".md".length).split("/"),
    })),
  );
}

export async function GET(_request: Request, { params }: RouteContext<"/md/[...slug]">) {
  const { slug } = await params;
  const match = pageForMarkdownPath(`/${slug.join("/")}.md`);
  if (!match) return agentFileResponse(notFoundMarkdown(), "markdown", { status: 404 });
  return agentFileResponse(pageMarkdownDocument(match.page, match.locale), "markdown", {
    canonical: absoluteUrl(localizePath(match.page.path, match.locale)),
  });
}
