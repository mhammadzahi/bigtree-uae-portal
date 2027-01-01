import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { collections } from "@/config/collections";
import { pages } from "@/config/pages";
import { serviceCountriesText, site } from "@/config/site";
import { localize, localizePath, type Locale } from "@/i18n/config";
import { JsonLd, collectionPageJsonLd } from "@/lib/json-ld";
import { absoluteUrl } from "@/lib/seo";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { textLinkClasses } from "@/components/button";
import { ContactLink, QuoteLink } from "@/components/cta-links";
import { ArrowRight, ArrowUpRight } from "@/components/icons";
import { cardImage as apSelection } from "./ap-selection/view";
import { cardImage as azSelection } from "./az-selection/view";
import { cardImage as ddSelection } from "./dd-selection/view";
import { cardImage as dkSelection } from "./dk-selection/view";
import { cardImage as bntSelection } from "./bnt-selection/view";
import { cardImage as stlzSelection } from "./stlz-selection/view";
import { cardImage as ldpSelection } from "./ldp-selection/view";
import { cardImage as kanSelection } from "./kan-selection/view";
import { cardImage as vcSelection } from "./vc-selection/view";
import { collectionsCopy } from "./copy";

/** One image per collection, keyed by the collection's key in src/config/collections/. */
const cardImages: Record<string, StaticImageData> = {
  "ap-selection": apSelection,
  "az-selection": azSelection,
  "dd-selection": ddSelection,
  "dk-selection": dkSelection,
  "bnt-selection": bntSelection,
  "stlz-selection": stlzSelection,
  "ldp-selection": ldpSelection,
  "kan-selection": kanSelection,
  "vc-selection": vcSelection,
};

const section = "mx-auto max-w-7xl px-4 sm:px-6 lg:px-8";

/** The collections hub in either language. */
export function CollectionsView({ locale }: { locale: Locale }) {
  const t = collectionsCopy[locale];
  const page = localize(pages.collections, locale);
  const list = collections.map((entry) => localize(entry, locale));
  return (
    <>
      <JsonLd
        data={collectionPageJsonLd({
          ...page,
          locale,
          items: list.map((collection) => ({
            name: collection.name,
            description: collection.summary,
            url: absoluteUrl(localizePath(collection.path, locale)),
          })),
        })}
      />

      {/* Hero */}
      <section className={`${section} pt-8 pb-12`}>
        <Breadcrumbs
          locale={locale}
          items={[{ name: t.breadcrumb, path: pages.collections.path }]}
        />
        <p className="mt-8 caption-1 text-brand-primary">{t.eyebrow}</p>
        <h1 className="mt-4 max-w-170 heading-3 text-brand-primary sm:heading-2">{t.headline}</h1>
        <p className="mt-6 max-w-170 body-7 text-muted">{t.intro(serviceCountriesText(locale))}</p>
        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
          <QuoteLink locale={locale} />
          <ContactLink locale={locale} />
        </div>
      </section>

      {/* Collections */}
      <section aria-labelledby="collections-heading" className={`${section} pt-8 pb-20`}>
        <h2 id="collections-heading" className="sr-only">
          {t.listHeading}
        </h2>
        <ul className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((collection, index) => (
            <li key={collection.key}>
              <Link
                href={localizePath(collection.path, locale)}
                className="group block rounded-2xl"
              >
                <span className="block overflow-hidden rounded-2xl border border-border bg-surface">
                  <Image
                    src={cardImages[collection.key]}
                    alt={collection.heroAlt}
                    // The first card is the largest image in the first screen on mobile.
                    preload={index === 0}
                    fetchPriority={index === 0 ? "high" : undefined}
                    placeholder="blur"
                    sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"
                    className="aspect-4/3 w-full object-cover transition-transform duration-500 ease-brand group-hover:scale-102 motion-reduce:group-hover:scale-100"
                  />
                </span>
                <span className="mt-4 block caption-2 text-brand-primary">
                  {collection.categories}
                </span>
                <span className="mt-1 flex items-start justify-between gap-4">
                  <span className="title-2 text-foreground transition-colors duration-300 ease-brand group-hover:text-brand-primary">
                    {collection.name}
                  </span>
                  <ArrowRight className="size-5 text-brand-primary" />
                </span>
                <span className="mt-1 block body-6 text-muted">{collection.summary}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* The full catalogue */}
      <section aria-labelledby="catalogue-heading" className={`${section} pt-4 pb-6`}>
        <div className="flex flex-col items-start rounded-3xl bg-brand-background p-6 sm:p-10">
          <h2 id="catalogue-heading" className="heading-5 text-foreground">
            {t.catalogueHeading}
          </h2>
          <p className="mt-3 max-w-xl body-3 text-muted">{t.catalogueBody}</p>
          <a
            href={`${site.groupWebsite}/`}
            target="_blank"
            rel="noopener"
            className={`${textLinkClasses} mt-6`}
          >
            {t.catalogueCta}
            <ArrowUpRight />
          </a>
        </div>
      </section>

      {/* Final call to action */}
      <section aria-labelledby="final-cta-heading" className={`${section} pt-16 pb-24`}>
        <div className="rounded-3xl bg-brand-tint p-6 sm:p-10 lg:p-16">
          <h2
            id="final-cta-heading"
            className="max-w-170 heading-4 text-brand-primary sm:heading-3"
          >
            {t.finalHeading}
          </h2>
          <p className="mt-4 max-w-xl body-3 text-foreground">{t.finalBody}</p>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
            <QuoteLink locale={locale} />
            <ContactLink locale={locale} />
          </div>
        </div>
      </section>
    </>
  );
}
