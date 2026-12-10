"use client";

import { usePathname } from "next/navigation";
import { localeInfo, localizePath, splitLocale } from "@/i18n/config";
import { ui } from "@/i18n/ui";

/**
 * Link to the current page in the other language. Every page exists in both
 * languages at the same path, so the switch keeps the visitor on the same page.
 * A plain <a>: the two languages have separate root layouts, so the browser
 * loads the page in full either way.
 */
export function LanguageSwitch({ className = "" }: { className?: string }) {
  const { locale, path } = splitLocale(usePathname());
  const other = locale === "ar" ? "en" : "ar";
  const t = ui[locale];
  return (
    <a
      href={localizePath(path, other)}
      hrefLang={localeInfo[other].hreflang}
      lang={localeInfo[other].lang}
      aria-label={t.switchLanguageLabel}
      className={className}
    >
      {t.switchLanguage}
    </a>
  );
}
