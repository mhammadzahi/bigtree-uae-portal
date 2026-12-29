import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { materialCollections, materialRanges } from "@/config/materials";
import { pages } from "@/config/pages";
import { serviceAreaText, serviceCountriesText, site } from "@/config/site";
import { localize, localizePath, type Locale } from "@/i18n/config";
import { JsonLd, collectionPageJsonLd } from "@/lib/json-ld";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { buttonClasses, textLinkClasses } from "@/components/button";
import { ContactLink, QuoteLink } from "@/components/cta-links";
import { FaqSection } from "@/components/faq-section";
import { ArrowRight } from "@/components/icons";
import { RangeSection } from "@/components/range-grid";
import heroImage from "@/assets/catalogue/materials/blue-upholstered-sofa-interior.webp";
import upholsteryImage from "@/assets/catalogue/upholstery-fabric-swatches.webp";
import draperyImage from "@/assets/catalogue/materials/striped-sheer-drapery.webp";
import leatherImage from "@/assets/catalogue/yellow-upholstery-leather-hide.webp";
import trimmingsImage from "@/assets/catalogue/materials/tasselled-curtain-tieback.webp";
import wallcoveringsImage from "@/assets/catalogue/materials/faceted-concrete-wall-tile.webp";
import lightingImage from "@/assets/catalogue/ceramic-and-wood-pendant-light.webp";
import rugImage from "@/assets/catalogue/rug-in-living-area-interior.webp";
import objectsImage from "@/assets/catalogue/sculptural-decorative-objects.webp";
import horecaImage from "@/assets/catalogue/materials/brass-nesting-bowls.webp";
import { materialsCopy } from "./copy";

/** One catalogue photo per range, keyed by the range's key in src/config/materials.ts. */
const rangeImages: Record<string, StaticImageData> = {
  upholstery: upholsteryImage,
  drapery: draperyImage,
  leathers: leatherImage,
  trimmings: trimmingsImage,
  wallcoverings: wallcoveringsImage,
  lighting: lightingImage,
  rugs: rugImage,
  objects: objectsImage,
  horeca: horecaImage,
};

const catalogueHome = `${site.groupWebsite}/`;

const section = "mx-auto max-w-7xl px-4 sm:px-6 lg:px-8";

/** The materials page in either language. */
export function MaterialsView({ locale }: { locale: Locale }) {
  const t = materialsCopy[locale];
  const page = localize(pages.materials, locale);
  const faqItems = t.faq({ area: serviceAreaText(locale), catalogueUrl: catalogueHome });
  return (
    <>
      <JsonLd
        data={collectionPageJsonLd({
          ...page,
          locale,
          items: materialRanges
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
        <Breadcrumbs locale={locale} items={[{ name: t.breadcrumb, path: pages.materials.path }]} />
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
        allHref={catalogueHome}
        allLabel={t.browseAll}
        ranges={materialRanges}
        images={rangeImages}
        locale={locale}
      />

      {/* Collection pages on this site */}
      <section aria-labelledby="collections-heading" className={`${section} pt-4 pb-6`}>
        <div className="rounded-3xl border border-border bg-surface p-6 sm:p-10">
          <h2 id="collections-heading" className="heading-5 text-foreground">
            {t.collectionsHeading}
          </h2>
          <p className="mt-3 max-w-xl body-3 text-muted">{t.collectionsIntro}</p>
          <ul className="mt-5 grid gap-x-6 gap-y-3 md:grid-cols-2">
            {materialCollections
              .map((link) => localize(link, locale))
              .map((link) => (
                <li key={link.href}>
                  <Link href={localizePath(link.href, locale)} className={textLinkClasses}>
                    {link.label}
                    <ArrowRight />
                  </Link>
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
          <div className="flex flex-col items-start rounded-3xl bg-brand-background p-6 sm:p-10">
            <h3 className="heading-5 text-foreground">{t.furnitureHeading}</h3>
            <p className="mt-3 max-w-xl body-3 text-muted">{t.furnitureBody}</p>
            <Link
              href={localizePath(pages.commercialFurniture.path, locale)}
              className={`${textLinkClasses} mt-6`}
            >
              {t.furnitureCta}
              <ArrowRight />
            </Link>
          </div>
          <div className="flex flex-col items-start rounded-3xl border border-border bg-surface p-6 sm:p-10">
            <h3 className="heading-5 text-foreground">{t.referencesHeading}</h3>
            <p className="mt-3 max-w-xl body-3 text-muted">{t.referencesBody}</p>
            <Link
              href={localizePath(pages.contact.path, locale)}
              className={`${buttonClasses("secondary")} mt-6`}
            >
              {t.referencesCta}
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
            <Link
              href={localizePath(pages.commercialFurniture.path, locale)}
              className={textLinkClasses}
            >
              {t.furnitureLink}
              <ArrowRight />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
