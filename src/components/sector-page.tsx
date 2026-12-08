import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { furnitureCatalogueUrl } from "@/config/furniture";
import { pages } from "@/config/pages";
import type { Sector } from "@/config/sectors";
import { sectorLinks, serviceCountriesText } from "@/config/site";
import { JsonLd, collectionPageJsonLd } from "@/lib/json-ld";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { textLinkClasses } from "@/components/button";
import { ContactLink, QuoteLink } from "@/components/cta-links";
import { FaqSection } from "@/components/faq-section";
import { ArrowRight, ArrowUpRight } from "@/components/icons";
import { RangeSection } from "@/components/range-grid";

const section = "mx-auto max-w-7xl px-4 sm:px-6 lg:px-8";

/** Shared layout for the hotel, restaurant and office furniture pages. */
export function SectorPage({
  sector,
  hero,
  images,
}: {
  sector: Sector;
  hero: StaticImageData;
  /** One image per range, keyed by the range's key. */
  images: Record<string, StaticImageData>;
}) {
  const otherSectors = sectorLinks.filter((link) => link.href !== sector.path);
  const related = [
    ...otherSectors.map((link) => ({ label: link.label, href: link.href })),
    ...sector.related,
    { label: "Fabrics, leathers, lighting and materials", href: pages.materials.path },
    { label: "CAD and 3D files", href: pages.cad.path },
  ];

  return (
    <>
      <JsonLd
        data={collectionPageJsonLd({
          ...sector,
          items: sector.ranges.map((range) => ({
            name: range.title,
            description: range.items,
            url: range.href,
          })),
        })}
      />

      {/* Hero */}
      <section className={`${section} pt-8 pb-20 lg:pb-24`}>
        <Breadcrumbs
          items={[
            { name: "Commercial furniture", path: pages.commercialFurniture.path },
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
              {sector.intro} BigTree serves projects in the {serviceCountriesText()}.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
              <QuoteLink />
              <ContactLink />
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
            <figcaption className="mt-3 caption-5 text-muted">
              From the BigTree catalogue
            </figcaption>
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
        heading={`${sector.label} ranges`}
        intro="Each range opens in the full BigTree catalogue, where you can browse every product and note references for your enquiry."
        allHref={furnitureCatalogueUrl}
        allLabel="Browse all furniture"
        ranges={sector.ranges}
        images={images}
      />

      {/* More in the catalogue, and related pages */}
      <section className={`${section} pt-4 pb-6`}>
        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-3xl bg-brand-background p-6 sm:p-10">
            <h2 className="heading-5 text-foreground">Also in the catalogue</h2>
            <ul className="mt-5 space-y-3">
              {sector.more.map((link) => (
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
            <h2 className="heading-5 text-foreground">Related</h2>
            <ul className="mt-5 space-y-3">
              {related.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className={textLinkClasses}>
                    {link.label}
                    <ArrowRight />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <FaqSection heading={`Questions about ${sector.label.toLowerCase()}`} items={sector.faq} />

      {/* Final call to action */}
      <section aria-labelledby="final-cta-heading" className={`${section} pt-4 pb-24`}>
        <div className="rounded-3xl bg-brand-tint p-6 sm:p-10 lg:p-16">
          <h2
            id="final-cta-heading"
            className="max-w-170 heading-4 text-brand-primary sm:heading-3"
          >
            Planning a {sector.key} project?
          </h2>
          <p className="mt-4 max-w-xl body-3 text-foreground">
            Send the products, quantities and project location, and BigTree&apos;s team will follow
            up with options and a quotation.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
            <QuoteLink />
            <ContactLink />
            <Link href={pages.estimator.path} className={textLinkClasses}>
              Estimate your budget
              <ArrowRight />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
