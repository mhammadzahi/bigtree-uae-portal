import Image from "next/image";
import Link from "next/link";
import { QuoteLink } from "@/components/cta-links";
import { LanguageSwitch } from "@/components/language-switch";
import { DesktopNav, MobileMenu } from "@/components/main-nav";
import { localizePath, type Locale } from "@/i18n/config";
import { ui } from "@/i18n/ui";
import logo from "@/assets/brand/bigtree-logo-burgundy.png";

export function SiteHeader({ locale }: { locale: Locale }) {
  const t = ui[locale];
  return (
    <header className="px-4 pt-4 sm:px-6 lg:px-8">
      {/* Floating bar. No backdrop-filter here: it would trap the fixed mobile menu panel inside the bar. */}
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 rounded-2xl border border-border bg-surface/80 py-2 ps-4 pe-2 shadow-soft sm:ps-6">
        {/* Official vertical logo, shown at its original aspect ratio. */}
        <Link href={localizePath("/", locale)} className="shrink-0 rounded-lg">
          <Image
            src={logo}
            alt={t.logoAlt}
            sizes="64px"
            loading="eager"
            className="h-16 w-auto lg:h-20"
          />
        </Link>

        <DesktopNav locale={locale} />

        <div className="flex items-center gap-4 max-lg:hidden">
          <LanguageSwitch className="title-4 text-muted underline-offset-8 transition-colors duration-300 ease-brand hover:text-brand-primary hover:underline" />
          <QuoteLink size="sm" locale={locale}>
            {t.quoteShort}
          </QuoteLink>
        </div>

        <MobileMenu locale={locale} />
      </div>
    </header>
  );
}
