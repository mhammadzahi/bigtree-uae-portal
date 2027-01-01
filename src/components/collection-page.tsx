import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import type { Collection } from "@/config/collections";
import { pages } from "@/config/pages";
import { serviceCountriesText } from "@/config/site";
import { localize, localizePath, type Locale } from "@/i18n/config";
import { JsonLd, collectionPageJsonLd } from "@/lib/json-ld";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { textLinkClasses } from "@/components/button";
import { collectionPageCopy } from "@/components/collection-copy";
import { ContactLink, QuoteLink } from "@/components/cta-links";
import { FaqSection } from "@/components/faq-section";
import { ArrowRight, ArrowUpRight } from "@/components/icons";
import { RangeSection } from "@/components/range-grid";

const section = "mx-auto max-w-7xl px-4 sm:px-6 lg:px-8";

/** Two column rows of a title and its text, used for the key facts and the product types. */
function Rows({
  id,
  heading,
  rows,
  children,
}: {
  id: string;
  heading: string;
  rows: Collection["facts"];
  /** Optional content under the rows. */
  children?: ReactNode;
}) {
  return (
    <section aria-labelledby={id} className={`${section} pt-8 pb-12`}>
      <div className="grid gap-8 lg:grid-cols-12">
        <h2 id={id} className="heading-4 text-foreground lg:col-span-4 lg:heading-3">
          {heading}
        </h2>
        <div className="lg:col-span-8">
          <dl className="divide-y divide-border border-y border-border">
            {rows.map((row) => (
              <div
                key={row.title}
                className="grid gap-2 py-5 sm:grid-cols-[minmax(0,14rem)_1fr] sm:gap-6"
              >
                <dt className="title-1 text-foreground">{row.title}</dt>
                <dd className="body-3 text-muted">{row.body}</dd>
              </div>
            ))}
          </dl>
          {children}
        </div>
      </div>
    </section>
  );
}

/** Shared layout for the collection pages under /collections/, in either language. */
export function CollectionPage({
  collection: entry,
  hero,
  images,
  locale,
}: {
  collection: Collection;
  hero: StaticImageData;
  /** One image per sample product, keyed by the sample's key. */
  images: Record<string, StaticImageData>;
  locale: Locale;
}) {
  const t = collectionPageCopy[locale];
  const collection = localize(entry, locale);
  const related = [
    { label: t.allCollections, href: pages.collections.path },
    ...collection.related.map((link) => localize(link, locale)),
    { label: t.cad, href: pages.cad.path },
  ];

  return (
    <>
      <JsonLd
        data={collectionPageJsonLd({
          ...collection,
          locale,
          items: collection.samples
            .map((sample) => localize(sample, locale))
            .map((sample) => ({ name: sample.title, description: sample.items, url: sample.href })),
        })}
      />

      {/* Hero */}
      <section className={`${section} pt-8 pb-20 lg:pb-24`}>
        <Breadcrumbs
          locale={locale}
          items={[
            { name: t.collections, path: pages.collections.path },
            { name: collection.name, path: collection.path },
          ]}
        />
        <div className="mt-8 grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="caption-1 text-brand-primary">
              {t.eyebrow} · {collection.categories}
            </p>
            <h1 className="mt-4 max-w-170 heading-3 text-brand-primary sm:heading-2">
              {collection.headline}
            </h1>
            <p className="mt-6 max-w-170 body-7 text-muted">
              {collection.intro} {t.serves(serviceCountriesText(locale))}
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
              <QuoteLink locale={locale} />
              <ContactLink locale={locale} />
            </div>
          </div>
          <figure className="lg:col-span-5">
            <Image
              src={hero}
              alt={collection.heroAlt}
              placeholder="blur"
              preload
              fetchPriority="high"
              sizes="(min-width: 1280px) 500px, (min-width: 1024px) 40vw, 100vw"
              className="aspect-4/3 w-full rounded-2xl border border-border object-cover"
            />
            <figcaption className="mt-3 caption-5 text-muted">{t.heroCaption}</figcaption>
          </figure>
        </div>
      </section>

      <Rows id="facts-heading" heading={t.factsHeading} rows={collection.facts} />
      <Rows id="types-heading" heading={t.typesHeading(collection.name)} rows={collection.types} />
      {collection.projects && (
        <Rows id="projects-heading" heading={t.projectsHeading} rows={collection.projects} />
      )}
      {collection.specify && (
        <Rows
          id="specify-heading"
          heading={t.specifyHeading(collection.name)}
          rows={collection.specify.steps}
        >
          <div className="mt-8 rounded-2xl border border-border bg-surface p-6 sm:p-8">
            <h3 className="title-1 text-foreground">{t.confirmHeading}</h3>
            <p className="mt-2 body-3 text-muted">{collection.specify.confirmIntro}</p>
            <ul className="mt-4 list-disc space-y-2 ps-6 body-3 text-muted marker:text-brand-primary">
              {collection.specify.confirm.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </Rows>
      )}

      <RangeSection
        heading={t.samplesHeading}
        intro={t.samplesIntro(collection.name)}
        allHref={collection.catalogueHref}
        allLabel={t.viewAll(collection.name)}
        ranges={collection.samples}
        images={images}
        locale={locale}
      />

      {/* More in the catalogue, and related pages */}
      <section className={`${section} pt-4 pb-6`}>
        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-3xl bg-brand-background p-6 sm:p-10">
            <h2 className="heading-5 text-foreground">{t.moreHeading}</h2>
            <ul className="mt-5 space-y-3">
              {collection.more
                .map((link) => localize(link, locale))
                .map((link) => (
                  <li key={link.href}>
                    <a href={link.href} target="_blank" rel="noopener" className={textLinkClasses}>
                      {link.label}
                      <ArrowUpRight />
                    </a>
                  </li>
                ))}
            </ul>
          </div>
          <div className="rounded-3xl border border-border bg-surface p-6 sm:p-10">
            <h2 className="heading-5 text-foreground">{t.relatedHeading}</h2>
            <ul className="mt-5 space-y-3">
              {related.map((link) => (
                <li key={link.href}>
                  <Link href={localizePath(link.href, locale)} className={textLinkClasses}>
                    {link.label}
                    <ArrowRight />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <FaqSection heading={t.faqHeading(collection.name)} items={collection.faq} />

      {/* Final call to action */}
      <section aria-labelledby="final-cta-heading" className={`${section} pt-4 pb-24`}>
        <div className="rounded-3xl bg-brand-tint p-6 sm:p-10 lg:p-16">
          <h2
            id="final-cta-heading"
            className="max-w-170 heading-4 text-brand-primary sm:heading-3"
          >
            {t.finalHeading(collection.name)}
          </h2>
          <p className="mt-4 max-w-xl body-3 text-foreground">{t.finalBody}</p>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
            <QuoteLink locale={locale} />
            <ContactLink locale={locale} />
            <Link href={localizePath(pages.estimator.path, locale)} className={textLinkClasses}>
              {t.estimate}
              <ArrowRight />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
