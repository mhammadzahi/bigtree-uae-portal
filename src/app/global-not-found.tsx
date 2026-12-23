import type { Metadata } from "next";
import { Geist, IBM_Plex_Sans_Arabic } from "next/font/google";
import { site } from "@/config/site";
import { NotFoundView } from "@/components/not-found-view";
import { SiteBody } from "@/components/site-body";
import "./globals.css";

// Not preloaded: the build adds this file's font preloads to every page on the
// site, so English pages would download the Arabic font and vice versa. The
// fonts still load from the stylesheet when this page is shown.
const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"], preload: false });
const plexArabic = IBM_Plex_Sans_Arabic({
  variable: "--font-arabic",
  subsets: ["arabic"],
  weight: ["400", "600"],
  preload: false,
});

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
    <html lang="en" className={`${geistSans.variable} ${plexArabic.variable} h-full antialiased`}>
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
