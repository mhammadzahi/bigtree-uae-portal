import type { ReactNode } from "react";
import type { Locale } from "@/i18n/config";
import { ui } from "@/i18n/ui";
import { JsonLd, organizationJsonLd, websiteJsonLd } from "@/lib/json-ld";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { Analytics, AnalyticsNoScript } from "@/components/analytics";
import { LeadTracking } from "@/components/lead-tracking";
import { BrandCursor } from "@/components/brand-cursor";

/**
 * Everything inside <body> that every page shares, in either language. Each
 * language's root layout renders <html> and <body> around it.
 */
export function SiteBody({ locale, children }: { locale: Locale; children: ReactNode }) {
  return (
    <>
      <AnalyticsNoScript />
      <a
        href="#main"
        className="sr-only button-sm focus:not-sr-only focus:absolute focus:start-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-brand-primary focus:px-3 focus:py-2 focus:text-on-brand"
      >
        {ui[locale].skipToContent}
      </a>
      <JsonLd data={organizationJsonLd} />
      <JsonLd data={websiteJsonLd} />
      <SiteHeader locale={locale} />
      <main id="main" className="flex-1">
        {children}
      </main>
      <SiteFooter locale={locale} />
      <BrandCursor />
      <Analytics />
      <LeadTracking />
    </>
  );
}
