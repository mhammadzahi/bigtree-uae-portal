import type { NextConfig } from "next";

const isProduction = process.env.SITE_ENV === "production";

// A Content-Security-Policy is deferred to Phase 5: a strict nonce-based CSP forces
// dynamic rendering of every page, so it needs a deliberate trade-off decision.
// HSTS is left to Cloudflare/Nginx so it is managed in one place.
const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
  // Belt and braces with the robots meta tag: keep non-production builds out of search.
  ...(isProduction ? [] : [{ key: "X-Robots-Tag", value: "noindex, nofollow" }]),
];

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  trailingSlash: true,
  poweredByHeader: false,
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
