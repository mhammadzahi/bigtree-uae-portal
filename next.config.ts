import type { NextConfig } from "next";
import { MARKDOWN_TARGET_HEADER } from "./src/lib/agent-files/markdown-target";

const isProduction = process.env.SITE_ENV === "production";

// A strict nonce-based script CSP forces dynamic rendering of every page, so the
// policy below leaves scripts alone and locks down everything else: plugins, the
// <base> tag, form targets and framing by other sites.
const contentSecurityPolicy = [
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  "upgrade-insecure-requests",
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: contentSecurityPolicy },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
  // HTTPS only for two years, on bigtree.ae and www (not other subdomains). Production
  // only, so local HTTP builds are never pinned.
  ...(isProduction ? [{ key: "Strict-Transport-Security", value: "max-age=63072000" }] : []),
  // Belt and braces with the robots meta tag: keep non-production builds out of search.
  ...(isProduction ? [] : [{ key: "X-Robots-Tag", value: "noindex, nofollow" }]),
];

// HTML pages point AI agents to llms.txt. Not on requests that ask for Markdown:
// src/proxy.ts may answer those with the page's Markdown version, whose own Link
// header (rel="canonical") a header set here would replace.
const pageHeaders = [
  { key: "Link", value: '<https://bigtree.ae/llms.txt>; rel="describedby"; type="text/plain"' },
];
const asksForMarkdown = [{ type: "header" as const, key: "accept", value: ".*text/markdown.*" }];

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  trailingSlash: true,
  poweredByHeader: false,
  // English and Arabic each have their own root layout, so unknown URLs use
  // app/global-not-found.tsx rather than a single root not-found page.
  // inlineCss: the stylesheet (about 12 KB) goes into each page's <head> instead
  // of a separate request, so the first paint doesn't wait for a CSS round trip.
  experimental: { globalNotFound: true, inlineCss: true },
  // Serve AVIF where supported (smaller than WebP), falling back to WebP.
  images: { formats: ["image/avif", "image/webp"] },
  async headers() {
    return [
      { source: "/:path*", headers: securityHeaders },
      // HTML pages: every page URL ends in "/".
      ...["/", "/:path+/"].map((source) => ({
        source,
        missing: asksForMarkdown,
        headers: pageHeaders,
      })),
    ];
  },
  async rewrites() {
    return {
      beforeFiles: [
        // Markdown version of a page: src/proxy.ts picks the page (a .md URL, or a
        // page request that prefers text/markdown) and sets this header.
        {
          source: "/:path*",
          has: [{ type: "header", key: MARKDOWN_TARGET_HEADER, value: "(?<mdtarget>.+)" }],
          destination: "/md/:mdtarget/",
        },
      ],
      afterFiles: [
        // One agent guide, at both spellings (one route folder, so case-insensitive
        // file systems never see two).
        { source: "/agents.md", destination: "/AGENTS.md" },
      ],
      fallback: [],
    };
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
