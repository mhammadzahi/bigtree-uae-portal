import type { Metadata } from "next";
import Link from "next/link";
import { buttonClasses, textLinkClasses } from "@/components/button";
import { contactHref } from "@/config/site";
import { localizePath, type Locale } from "@/i18n/config";
import { ui } from "@/i18n/ui";

export function notFoundMetadata(locale: Locale): Metadata {
  return {
    title: ui[locale].notFound.title,
    // Overrides the layout's production `index, follow` so it can't contradict
    // the `noindex` Next.js adds to 404 responses.
    robots: { index: false, follow: true },
  };
}

export function NotFoundView({
  locale,
  headingLevel = 1,
}: {
  locale: Locale;
  /** 2 when a second language's message follows the page's h1. */
  headingLevel?: 1 | 2;
}) {
  const t = ui[locale].notFound;
  const Heading = headingLevel === 1 ? "h1" : "h2";
  return (
    <section className="mx-auto max-w-7xl px-4 pt-20 pb-24 sm:px-6 lg:px-8">
      <p className="caption-1 text-brand-primary">{t.eyebrow}</p>
      <Heading className="mt-4 max-w-170 heading-3 text-brand-primary sm:heading-2">
        {t.title}
      </Heading>
      <p className="mt-6 max-w-xl body-7 text-muted">{t.body}</p>
      <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
        <Link href={localizePath("/", locale)} className={buttonClasses("primary")}>
          {t.home}
        </Link>
        <Link href={localizePath(contactHref, locale)} className={textLinkClasses}>
          {t.contact}
        </Link>
      </div>
    </section>
  );
}
