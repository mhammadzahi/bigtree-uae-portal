import type { Metadata, Viewport } from "next";
import { IBM_Plex_Sans_Arabic } from "next/font/google";
import { pages } from "@/config/pages";
import { site } from "@/config/site";
import { localeInfo } from "@/i18n/config";
import { robotsDirective } from "@/lib/seo";
import { SiteBody } from "@/components/site-body";
import "../globals.css";

// Arabic pages render all text, Latin included, in IBM Plex Sans Arabic: its
// Latin files cover spaces, digits and brand names, so every paragraph needs
// them and they are preloaded with the Arabic ones. Weights match globals.css
// (400 body, 500 and 600 headings and labels). display "optional": if the font
// isn't ready at first paint, that page view keeps the fallback, so Arabic text
// never reflows (the fallback's Arabic glyphs differ in width by system, so
// metric overrides can't prevent the shift). The font is cached for later views.
const plexArabic = IBM_Plex_Sans_Arabic({
  variable: "--font-arabic",
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "600"],
  display: "optional",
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
      className={`${plexArabic.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col font-sans">
        <SiteBody locale="ar">{children}</SiteBody>
      </body>
    </html>
  );
}
