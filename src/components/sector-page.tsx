import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { furnitureCatalogueUrl } from "@/config/furniture";
import { pages } from "@/config/pages";
import type { Sector } from "@/config/sectors";
import { sectorLinks, serviceCountriesText } from "@/config/site";
import { localize, localizePath, type Locale } from "@/i18n/config";
import { JsonLd, collectionPageJsonLd } from "@/lib/json-ld";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { textLinkClasses } from "@/components/button";
import { ContactLink, QuoteLink } from "@/components/cta-links";
import { FaqSection } from "@/components/faq-section";
import { ArrowRight, ArrowUpRight } from "@/components/icons";
import { RangeSection } from "@/components/range-grid";

const section = "mx-auto max-w-7xl px-4 sm:px-6 lg:px-8";

/** Fixed text of the sector pages. Sector content comes from src/config/sectors.ts. */
const en = {
  commercialFurniture: "Commercial furniture",
  serves: (countries: string) => `BigTree serves projects in the ${countries}.`,
  heroCaption: "From the BigTree catalogue",
  rangesHeading: (label: string) => `${label} ranges`,
  rangesIntro:
    "Each range opens in the full BigTree catalogue, where you can browse every product and note references for your enquiry.",
  browseAll: "Browse all furniture",
  moreHeading: "Also in the catalogue",
  relatedHeading: "Related",
  materials: "Fabrics, leathers, lighting and materials",
  cad: "CAD and 3D files",
  faqHeading: (label: string) => `Questions about ${label.toLowerCase()}`,
  finalHeading: (key: Sector["key"]) => `Planning a ${key} project?`,
  finalBody:
    "Send the products, quantities and project location, and BigTree's team will follow up with options and a quotation.",
  estimate: "Estimate your budget",
};

const projectNames: Record<Sector["key"], string> = {
  hotel: "فندق",
  restaurant: "مطعم",
  office: "مكتب",
};

const ar: typeof en = {
  commercialFurniture: "الأثاث التجاري",
  serves: (countries) => `تخدم BigTree المشاريع في ${countries}.`,
  heroCaption: "من كتالوج BigTree",
  rangesHeading: (label) => `تشكيلات ${label}`,
  rangesIntro:
    "تفتح كل تشكيلة في كتالوج BigTree الكامل، حيث يمكنك تصفّح جميع المنتجات وتدوين مراجعها لطلبك.",
  browseAll: "تصفّح جميع الأثاث",
  moreHeading: "المزيد في الكتالوج",
  relatedHeading: "صفحات ذات صلة",
  materials: "الأقمشة والجلود والإضاءة والخامات",
  cad: "ملفات CAD و3D",
  faqHeading: (label) => `أسئلة حول ${label}`,
  finalHeading: (key) => `تخطط لمشروع ${projectNames[key]}؟`,
  finalBody: "أرسل المنتجات والكميات وموقع المشروع، وسيتابع معك فريق BigTree بالخيارات وعرض سعر.",
  estimate: "قدّر ميزانيتك",
};

const copy: Record<Locale, typeof en> = { en, ar };

/** Shared layout for the hotel, restaurant and office furniture pages, in either language. */
export function SectorPage({
  sector: entry,
  hero,
  images,
  locale,
}: {
  sector: Sector;
  hero: StaticImageData;
  /** One image per range, keyed by the range's key. */
  images: Record<string, StaticImageData>;
  locale: Locale;
}) {
  const t = copy[locale];
  const sector = localize(entry, locale);
  const otherSectors = sectorLinks.filter((link) => link.href !== sector.path);
  const related = [
    ...otherSectors.map((link) => localize(link, locale)),
    ...sector.related.map((link) => localize(link, locale)),
    { label: t.materials, href: pages.materials.path },
    { label: t.cad, href: pages.cad.path },
  ];

  return (
    <>
      <JsonLd
        data={collectionPageJsonLd({
          ...sector,
          locale,
          items: sector.ranges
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
          items={[
            { name: t.commercialFurniture, path: pages.commercialFurniture.path },
            { name: sector.label, path: sector.path },
          ]}
        />
        <div className="mt-8 grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="caption-1 text-brand-primary">{sector.label}</p>
            <h1 className="mt-4 max-w-170 heading-3 text-brand-primary sm:heading-2">
              {sector.headline}
            </h1>
            <p className="mt-6 max-w-170 body-7 text-muted">
              {sector.intro} {t.serves(serviceCountriesText(locale))}
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
              <QuoteLink locale={locale} />
              <ContactLink locale={locale} />
            </div>
          </div>
          <figure className="lg:col-span-5">
            <Image
              src={hero}
              alt={sector.heroAlt}
              placeholder="blur"
              preload
              sizes="(min-width: 1280px) 500px, (min-width: 1024px) 40vw, 100vw"
              className="aspect-4/3 w-full rounded-2xl border border-border object-cover"
            />
            <figcaption className="mt-3 caption-5 text-muted">{t.heroCaption}</figcaption>
          </figure>
        </div>
      </section>

      {/* Areas */}
      <section aria-labelledby="areas-heading" className={`${section} pt-8 pb-12`}>
        <div className="grid gap-8 lg:grid-cols-12">
          <h2 id="areas-heading" className="heading-4 text-foreground lg:col-span-4 lg:heading-3">
            {sector.areasHeading}
          </h2>
          <dl className="divide-y divide-border border-y border-border lg:col-span-8">
            {sector.areas.map((area) => (
              <div
                key={area.title}
                className="grid gap-2 py-5 sm:grid-cols-[minmax(0,14rem)_1fr] sm:gap-6"
              >
                <dt className="title-1 text-foreground">{area.title}</dt>
                <dd className="body-3 text-muted">{area.body}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <RangeSection
        heading={t.rangesHeading(sector.label)}
        intro={t.rangesIntro}
        allHref={furnitureCatalogueUrl}
        allLabel={t.browseAll}
        ranges={sector.ranges}
        images={images}
        locale={locale}
      />

      {/* More in the catalogue, and related pages */}
      <section className={`${section} pt-4 pb-6`}>
        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-3xl bg-brand-background p-6 sm:p-10">
            <h2 className="heading-5 text-foreground">{t.moreHeading}</h2>
            <ul className="mt-5 space-y-3">
              {sector.more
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

      <FaqSection heading={t.faqHeading(sector.label)} items={sector.faq} />

      {/* Final call to action */}
      <section aria-labelledby="final-cta-heading" className={`${section} pt-4 pb-24`}>
        <div className="rounded-3xl bg-brand-tint p-6 sm:p-10 lg:p-16">
          <h2
            id="final-cta-heading"
            className="max-w-170 heading-4 text-brand-primary sm:heading-3"
          >
            {t.finalHeading(sector.key)}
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
