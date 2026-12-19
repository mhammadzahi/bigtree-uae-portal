import { NextResponse, type NextRequest } from "next/server";
import { isLive } from "@/config/pages";
import { splitLocale } from "@/i18n/config";
import { prefersMarkdown } from "@/lib/agent-files/accept";
import { agentFilePaths, agentFileResponse, notFoundMarkdown } from "@/lib/agent-files/http";
import { MARKDOWN_TARGET_HEADER } from "@/lib/agent-files/markdown-target";
import { markdownPath, pageForMarkdownPath } from "@/lib/seo";

/**
 * Routing for AI agents, in front of the prerendered pages:
 * - /<page>.md and /ar/<page>.md are sent to the page's Markdown version
 *   (app/md/[...slug]) through the hand-off header below. Other .md paths get a
 *   Markdown 404 from here, so unknown paths are never rendered or cached. The
 *   agent files pass through.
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

/**
 * Sends the request to a page's Markdown version: sets MARKDOWN_TARGET_HEADER,
 * which the beforeFiles rewrite in next.config.ts turns into /md/<target>/.
 * NextResponse.rewrite is not used: behind nginx, with `next start --hostname
 * 127.0.0.1`, Next.js turns the proxy's URL host into "localhost", sees another
 * origin than its own and fetches the rewrite as an external URL, which fails
 * (500). A config rewrite matches paths only, so the origin never matters.
 */
const markdownRoute = (mdPath: string, request: NextRequest, init?: ResponseInit) => {
  const headers = new Headers(request.headers);
  headers.set(MARKDOWN_TARGET_HEADER, mdPath.slice(1, -".md".length));
  const response = NextResponse.next({ request: { headers } });
  new Headers(init?.headers).forEach((value, key) => response.headers.set(key, value));
  return response;
};

/**
 * Lets the request through unchanged. Only this proxy may set the hand-off
 * header, so one sent by a client is dropped: a request can never make a URL
 * serve another page's Markdown.
 */
const passThrough = (request: NextRequest) => {
  if (!request.headers.has(MARKDOWN_TARGET_HEADER)) return NextResponse.next();
  const headers = new Headers(request.headers);
  headers.delete(MARKDOWN_TARGET_HEADER);
  return NextResponse.next({ request: { headers } });
};

const notFound = () => agentFileResponse(notFoundMarkdown(), "markdown", { status: 404 });

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  if (pathname.endsWith(".md")) {
    if (agentFiles.has(pathname)) return passThrough(request);
    return pageForMarkdownPath(pathname) ? markdownRoute(pathname, request) : notFound();
  }
  if (pathname.startsWith("/md/")) return notFound();

  const isRead = request.method === "GET" || request.method === "HEAD";
  if (isRead && isLive(pathname) && prefersMarkdown(request.headers.get("accept") ?? "")) {
    const { locale, path } = splitLocale(pathname);
    return markdownRoute(markdownPath(path, locale), request, { headers: { Vary: "Accept" } });
  }
  return passThrough(request);
}

export const config = {
  // .md URLs, the internal /md/ route, page URLs (they all end in "/") when Accept
  // mentions text/markdown, and any request carrying the hand-off header (so a
  // client-sent one is removed). Literal values: Next.js reads them at build time,
  // so the header name repeats MARKDOWN_TARGET_HEADER.
  matcher: [
    "/:path(.+\\.md)",
    "/md/:path*",
    { source: "/", has: [{ type: "header", key: "accept", value: ".*text/markdown.*" }] },
    {
      source: "/:path((?!api/|admin/|_next/).+/)",
      has: [{ type: "header", key: "accept", value: ".*text/markdown.*" }],
    },
    { source: "/:path*", has: [{ type: "header", key: "x-bt-markdown-target" }] },
  ],
};
