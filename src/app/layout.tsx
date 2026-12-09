import type { Metadata, Viewport } from "next";
import { Geist } from "next/font/google";
import { site } from "@/config/site";
import { robotsDirective } from "@/lib/seo";
import { JsonLd, organizationJsonLd, websiteJsonLd } from "@/lib/json-ld";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { Analytics, AnalyticsNoScript } from "@/components/analytics";
import { BrandCursor } from "@/components/brand-cursor";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const viewport: Viewport = {
  themeColor: "#ffffff",
};

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `Commercial Furniture & Interior Products UAE | ${site.name}`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  robots: robotsDirective(),
  openGraph: {
    type: "website",
    siteName: site.name,
    locale: site.locale,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${geistSans.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col font-sans">
        <AnalyticsNoScript />
        <a
          href="#main"
          className="sr-only button-sm focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:rounded-lg focus:bg-brand-primary focus:px-3 focus:py-2 focus:text-on-brand"
        >
          Skip to content
        </a>
        <JsonLd data={organizationJsonLd} />
        <JsonLd data={websiteJsonLd} />
        <SiteHeader />
        <main id="main" className="flex-1">
          {children}
        </main>
        <SiteFooter />
        <BrandCursor />
        <Analytics />
      </body>
    </html>
  );
}
