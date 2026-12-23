import type { Metadata } from "next";
import { site } from "@/config/site";
import { NotFoundView } from "@/components/not-found-view";
import { SiteBody } from "@/components/site-body";
import "./globals.css";

// No web fonts here: the build ships this file's stylesheet, font rules
// included, with every page on the site, where they would clash with the
// layouts' own fonts and download the same files twice. This page uses the
// system font stack from globals.css instead.

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: `Page not found | الصفحة غير موجودة | ${site.name}`,
  robots: { index: false, follow: true },
};

/**
 * 404 page for any URL without a page, in either language. It renders outside
 * both root layouts, so it can't tell which language the visitor came from:
 * the message is in English and Arabic, inside the English site frame.
 */
export default function GlobalNotFound() {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="flex min-h-full flex-col font-sans">
        <SiteBody locale="en">
          <NotFoundView locale="en" />
          <div lang="ar" dir="rtl">
            <NotFoundView locale="ar" headingLevel={2} />
          </div>
        </SiteBody>
      </body>
    </html>
  );
}
