import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { furnitureCatalogueUrl, furnitureRanges } from "@/config/furniture";
import { isLive, pages } from "@/config/pages";
import { sectorLinks, serviceAreaText, serviceCountriesText, site } from "@/config/site";
import { localize, localizePath, type Locale } from "@/i18n/config";
import { JsonLd, collectionPageJsonLd } from "@/lib/json-ld";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { buttonClasses, textLinkClasses } from "@/components/button";
import { ContactLink, QuoteLink } from "@/components/cta-links";
import { FaqSection } from "@/components/faq-section";
import { ArrowRight } from "@/components/icons";
import { RangeSection } from "@/components/range-grid";
import { MaybeLink } from "@/components/maybe-link";
import heroImage from "@/assets/catalogue/modular-sofa-seating.webp";
import sofaImage from "@/assets/catalogue/furniture/curved-chaise-sofa.webp";
import chairImage from "@/assets/catalogue/furniture/upholstered-dining-armchair.webp";
import tableImage from "@/assets/catalogue/furniture/stone-pedestal-side-table.webp";
import outdoorImage from "@/assets/catalogue/furniture/outdoor-lounge-set.webp";
import storageImage from "@/assets/catalogue/furniture/sideboard.webp";
import bedImage from "@/assets/catalogue/furniture/boxspring-bed.webp";
import deskImage from "@/assets/catalogue/furniture/trestle-desk.webp";
import gamesImage from "@/assets/catalogue/furniture/air-hockey-table.webp";
import bathroomImage from "@/assets/catalogue/furniture/freestanding-washbasin.webp";
import { commercialFurnitureCopy } from "./copy";

/** One catalogue photo per range, keyed by the range's key in src/config/furniture.ts. */
const rangeImages: Record<string, StaticImageData> = {
  sofas: sofaImage,
  seating: chairImage,
  tables: tableImage,
  outdoor: outdoorImage,
  storage: storageImage,
  bedrooms: bedImage,
  desks: deskImage,
  games: gamesImage,
  bathroom: bathroomImage,
};

const section = "mx-auto max-w-7xl px-4 sm:px-6 lg:px-8";

/** The commercial furniture page in either language. */
export function CommercialFurnitureView({ locale }: { locale: Locale }) {
  const t = commercialFurnitureCopy[locale];
  const page = localize(pages.commercialFurniture, locale);
  const faqItems = t.faq({ area: serviceAreaText(locale), catalogueUrl: furnitureCatalogueUrl });
  return (
    <>
      <JsonLd
        data={collectionPageJsonLd({
          ...page,
          locale,
          items: furnitureRanges
            .map((range) => localize(range, locale))
            .map((range) => ({
              name: range.title,
              description: range.items,
              url: range.href,
            })),
        })}
      />
      {/* Hero */}
      <section className={`${section} pt-8 pb-20 lg:pb-24`}>
        <Breadcrumbs
          locale={locale}
          items={[{ name: t.breadcrumb, path: pages.commercialFurniture.path }]}
        />
        <div className="mt-8 grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="caption-1 text-brand-primary">{t.eyebrow}</p>
            <h1 className="mt-4 max-w-170 heading-3 text-brand-primary sm:heading-2">
              {t.headline}
            </h1>
            <p className="mt-6 max-w-170 body-7 text-muted">
              {t.introBefore}{" "}
              <a
                href={site.groupWebsite}
                target="_blank"
                rel="noopener"
                className="text-brand-primary underline underline-offset-4"
              >
                {t.introLink}
              </a>{" "}
              {t.introAfter(serviceCountriesText(locale))}
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
              <QuoteLink locale={locale} />
              <ContactLink locale={locale} />
            </div>
          </div>
          <figure className="lg:col-span-5">
            <Image
              src={heroImage}
              alt={t.heroAlt}
              placeholder="blur"
              preload
              fetchPriority="high"
              sizes="(min-width: 1280px) 500px, (min-width: 1024px) 40vw, 100vw"
              className="aspect-4/3 w-full rounded-2xl object-cover"
            />
            <figcaption className="mt-3 caption-5 text-muted">{t.heroCaption}</figcaption>
          </figure>
        </div>
      </section>

      <RangeSection
        heading={t.rangesHeading}
        intro={t.rangesIntro}
        allHref={furnitureCatalogueUrl}
        allLabel={t.browseAll}
        ranges={furnitureRanges}
        images={rangeImages}
        locale={locale}
      />

      {/* Project types */}
      <section aria-labelledby="sectors-heading" className={`${section} pt-16 pb-20`}>
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 id="sectors-heading" className="heading-4 text-foreground lg:heading-3">
              {t.sectorsHeading}
            </h2>
            <p className="mt-4 max-w-sm body-3 text-muted">{t.sectorsIntro}</p>
          </div>
          <ul className="divide-y divide-border border-y border-border lg:col-span-8">
            {sectorLinks
              .map((link) => localize(link, locale))
              .map((sector) => (
                <li key={sector.href}>
                  <MaybeLink
                    href={localizePath(sector.href, locale)}
                    className="grid grid-cols-[1fr_auto] items-center gap-x-6 gap-y-2 py-6 sm:grid-cols-[minmax(0,14rem)_1fr_auto]"
                  >
                    <span className="title-1 text-foreground transition-colors duration-300 ease-brand group-hover:text-brand-primary">
                      {sector.label}
                    </span>
                    <span className="col-start-1 row-start-2 body-6 text-muted sm:col-start-2 sm:row-start-1">
                      {sector.summary}
                    </span>
                    {isLive(sector.href) && (
                      <ArrowRight className="row-span-2 text-brand-primary sm:row-span-1" />
                    )}
                  </MaybeLink>
                </li>
              ))}
          </ul>
        </div>
      </section>

      {/* Specification support */}
      <section aria-labelledby="spec-heading" className={`${section} pt-4 pb-6`}>
        <h2 id="spec-heading" className="sr-only">
          {t.specHeading}
        </h2>
        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-3xl bg-brand-background p-6 sm:p-10">
            <h3 className="heading-5 text-foreground">{t.finishesHeading}</h3>
            <p className="mt-3 max-w-xl body-3 text-muted">{t.finishesBody}</p>
          </div>
          <div className="flex flex-col items-start rounded-3xl border border-border bg-surface p-6 sm:p-10">
            <h3 className="heading-5 text-foreground">{t.cadHeading}</h3>
            <p className="mt-3 max-w-xl body-3 text-muted">{t.cadBody}</p>
            <Link
              href={localizePath(pages.cad.path, locale)}
              className={`${buttonClasses("secondary")} mt-6`}
            >
              {t.cadCta}
            </Link>
          </div>
        </div>
      </section>

      <FaqSection heading={t.faqHeading} items={faqItems} />

      {/* Final call to action */}
      <section aria-labelledby="final-cta-heading" className={`${section} pt-4 pb-24`}>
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
