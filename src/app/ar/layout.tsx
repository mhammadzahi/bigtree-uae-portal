import type { Metadata, Viewport } from "next";
import { Geist, IBM_Plex_Sans_Arabic } from "next/font/google";
import { pages } from "@/config/pages";
import { site } from "@/config/site";
import { localeInfo } from "@/i18n/config";
import { robotsDirective } from "@/lib/seo";
import { SiteBody } from "@/components/site-body";
import "../globals.css";

// Latin text on Arabic pages (brand and product names, emails) keeps Geist.
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const plexArabic = IBM_Plex_Sans_Arabic({
  variable: "--font-arabic",
  subsets: ["arabic"],
  weight: ["400", "500", "600", "700"],
});

export const viewport: Viewport = {
  themeColor: "#ffffff",
};

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: pages.home.ar.title,
    template: `%s | ${site.name}`,
  },
  description: site.descriptionAr,
  robots: robotsDirective(),
  openGraph: {
    type: "website",
    siteName: site.name,
    locale: localeInfo.ar.ogLocale,
  },
};

/** Root layout for the Arabic pages: right to left, with an Arabic typeface. */
export default function ArabicRootLayout({ children }: LayoutProps<"/ar">) {
  return (
    <html
      lang={localeInfo.ar.lang}
      dir={localeInfo.ar.dir}
      className={`${geistSans.variable} ${plexArabic.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col font-sans">
        <SiteBody locale="ar">{children}</SiteBody>
      </body>
    </html>
  );
}
