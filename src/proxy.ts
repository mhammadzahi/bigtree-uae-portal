import { NextResponse, type NextRequest } from "next/server";
import { isLive } from "@/config/pages";
import { splitLocale } from "@/i18n/config";
import { prefersMarkdown } from "@/lib/agent-files/accept";
import { agentFilePaths, agentFileResponse, notFoundMarkdown } from "@/lib/agent-files/http";
import { markdownPath, pageForMarkdownPath } from "@/lib/seo";

/**
 * Routing for AI agents, in front of the prerendered pages:
 * - /<page>.md and /ar/<page>.md are rewritten to the page's Markdown version
 *   (app/md/[...slug]). Other .md paths get a Markdown 404 from here, so unknown
 *   paths are never rendered or cached. The agent files pass through.
 * - /md/ is internal: requested directly, it answers 404.
 * - A page request whose Accept header ranks text/markdown above text/html
 *   gets the page's Markdown version, with Vary: Accept. Page requests that do
 *   not mention text/markdown (every browser) never run this, so pages stay
 *   prerendered and untouched. (Next.js sets Vary itself on HTML pages and
 *   replaces any other value, so the HTML responses cannot add Accept here.)
 */
const agentFiles = new Set<string>([
  agentFilePaths.agents,
  agentFilePaths.agentsLowercase,
  agentFilePaths.auth,
  agentFilePaths.sitemap,
]);

const markdownRoute = (mdPath: string, request: NextRequest) =>
  new URL(`/md${mdPath.slice(0, -".md".length)}`, request.url);

const notFound = () => agentFileResponse(notFoundMarkdown(), "markdown", { status: 404 });

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  if (pathname.endsWith(".md")) {
    if (agentFiles.has(pathname)) return NextResponse.next();
    return pageForMarkdownPath(pathname)
      ? NextResponse.rewrite(markdownRoute(pathname, request))
      : notFound();
  }
  if (pathname.startsWith("/md/")) return notFound();

  const isRead = request.method === "GET" || request.method === "HEAD";
  if (isRead && isLive(pathname) && prefersMarkdown(request.headers.get("accept") ?? "")) {
    const { locale, path } = splitLocale(pathname);
    return NextResponse.rewrite(markdownRoute(markdownPath(path, locale), request), {
      headers: { Vary: "Accept" },
    });
  }
  return NextResponse.next();
}

export const config = {
  // .md URLs, the internal /md/ route, and page URLs (they all end in "/") when
  // Accept mentions text/markdown. Literal values: Next.js reads them at build time.
  matcher: [
    "/:path(.+\\.md)",
    "/md/:path*",
    { source: "/", has: [{ type: "header", key: "accept", value: ".*text/markdown.*" }] },
    {
      source: "/:path((?!api/|admin/|_next/).+/)",
      has: [{ type: "header", key: "accept", value: ".*text/markdown.*" }],
    },
  ],
};
