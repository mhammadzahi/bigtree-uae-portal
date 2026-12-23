import type { Metadata, Viewport } from "next";
import { Geist } from "next/font/google";
import { site } from "@/config/site";
import { robotsDirective } from "@/lib/seo";
import { SiteBody } from "@/components/site-body";
import "../globals.css";

// Not preloaded: the build also ships this font rule to the Arabic pages, which
// would then download Geist without using it. The CSS is inlined in each page
// (next.config.ts), so English pages still find and fetch the font at once.
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  preload: false,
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

/** Root layout for the English pages. Arabic pages have their own, in app/ar/. */
export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${geistSans.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col font-sans">
        <SiteBody locale="en">{children}</SiteBody>
      </body>
    </html>
  );
}
