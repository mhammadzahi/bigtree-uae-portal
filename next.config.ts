import type { NextConfig } from "next";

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

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  trailingSlash: true,
  poweredByHeader: false,
  // English and Arabic each have their own root layout, so unknown URLs use
  // app/global-not-found.tsx rather than a single root not-found page.
  experimental: { globalNotFound: true },
  // Serve AVIF where supported (smaller than WebP), falling back to WebP.
  images: { formats: ["image/avif", "image/webp"] },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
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
