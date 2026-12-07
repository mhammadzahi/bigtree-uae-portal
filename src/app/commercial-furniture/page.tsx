import type { Metadata } from "next";
import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { furnitureCatalogueUrl, furnitureRanges } from "@/config/furniture";
import { isLive, pages } from "@/config/pages";
import {
  sectorLinks,
  serviceAreaText,
  serviceCountriesText,
  site,
  whatsappHref,
} from "@/config/site";
import { JsonLd, collectionPageJsonLd, type FaqItem } from "@/lib/json-ld";
import { pageMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { buttonClasses, textLinkClasses } from "@/components/button";
import { ContactLink, QuoteLink } from "@/components/cta-links";
import { FaqSection } from "@/components/faq-section";
import { ArrowRight, ArrowUpRight } from "@/components/icons";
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

export const metadata: Metadata = pageMetadata(pages.commercialFurniture);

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

// Every answer uses facts from the catalogue or confirmed business details only.
const faqItems: FaqItem[] = [
  {
    question: "What commercial furniture does BigTree supply?",
    answer:
      "Sofas, chairs, stools and benches, tables, outdoor furniture, storage, bedroom furniture, desks, games tables and bathroom fixtures for hotel, restaurant and office projects.",
  },
  {
    question: "Does BigTree supply outdoor furniture?",
    answer:
      "Yes. The catalogue includes outdoor sofas, lounge and dining chairs, stools, dining and lounge tables and parasols, alongside outdoor lighting.",
  },
  {
    question: "Can I choose the upholstery fabric or leather?",
    answer:
      "Many seating and bedroom pieces are listed in several upholstery fabrics and leathers. Include your preferred finish in your enquiry and our team will confirm the options available for that product.",
  },
  {
    question: "Are furniture prices published?",
    answer:
      "No. Pricing is confirmed per project in a quotation. Send the products, quantities and project location to receive one.",
  },
  {
    question: "Which countries does BigTree supply furniture to?",
    answer: `BigTree serves projects across the GCC, including the ${serviceAreaText()}.`,
  },
  {
    question: "Where can I see every furniture product?",
    answer: `The full BigTree catalogue, with every product in each range, is on the BigTree Group website at ${furnitureCatalogueUrl}. Note the product names when you send an enquiry.`,
  },
  {
    question: "How can I estimate a furniture budget for my project?",
    answer:
      "Use the project estimator at bigtree.ae/project-estimator/: choose the industry, quantity and style, and our team will follow up with an estimate and the product specifications.",
  },
  {
    question: "Can I get CAD or 3D files for furniture?",
    answer:
      "Yes. Designers and architects can request DWG, SKP, RFA and PDF specification files for design development.",
  },
];

const cadRequestHref =
  whatsappHref("Hello BigTree, I would like to request CAD and 3D files for furniture.") ??
  "/contact/";

const section = "mx-auto max-w-7xl px-4 sm:px-6 lg:px-8";

export default function CommercialFurniturePage() {
  return (
    <>
      <JsonLd
        data={collectionPageJsonLd({
          ...pages.commercialFurniture,
          items: furnitureRanges.map((range) => ({
            name: range.title,
            description: range.items,
            url: range.href,
          })),
        })}
      />
      {/* Hero */}
      <section className={`${section} pt-8 pb-20 lg:pb-24`}>
        <Breadcrumbs
          items={[{ name: "Commercial furniture", path: pages.commercialFurniture.path }]}
        />
        <div className="mt-8 grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="caption-1 text-brand-primary">Commercial furniture</p>
            <h1 className="mt-4 max-w-170 heading-3 text-brand-primary sm:heading-2">
              Furniture for hotel, restaurant and office projects
            </h1>
            <p className="mt-6 max-w-170 body-7 text-muted">
              Sofas, seating, tables, storage, bedroom, outdoor and leisure furniture from the{" "}
              <a
                href={site.groupWebsite}
                target="_blank"
                rel="noopener"
                className="text-brand-primary underline underline-offset-4"
              >
                BigTree Group
              </a>{" "}
              catalogue, for hospitality and workplace projects in the {serviceCountriesText()}.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
              <QuoteLink />
              <ContactLink />
            </div>
          </div>
          <figure className="lg:col-span-5">
            <Image
              src={heroImage}
              alt="Modular sofa with ribbed cushions in yellow, green and grey around a timber side unit"
              placeholder="blur"
              preload
              sizes="(min-width: 1280px) 500px, (min-width: 1024px) 40vw, 100vw"
              className="aspect-4/3 w-full rounded-2xl object-cover"
            />
            <figcaption className="mt-3 caption-5 text-muted">
              From the BigTree furniture collection
            </figcaption>
          </figure>
        </div>
      </section>

      {/* Ranges */}
      <section aria-labelledby="ranges-heading" className={`${section} pt-16 pb-20`}>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <h2 id="ranges-heading" className="heading-4 text-foreground lg:heading-3">
              Furniture ranges
            </h2>
            <p className="mt-4 max-w-xl body-3 text-muted">
              Each range opens in the full BigTree catalogue, where you can browse every product and
              note references for your enquiry.
            </p>
          </div>
          <a
            href={furnitureCatalogueUrl}
            target="_blank"
            rel="noopener"
            className="group inline-flex items-center gap-1.5 button-md text-brand-primary underline-offset-4 hover:underline"
          >
            Browse all furniture
            <ArrowUpRight />
          </a>
        </div>

        <ul className="mt-12 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 sm:gap-y-12 lg:grid-cols-3">
          {furnitureRanges.map((range) => (
            <li key={range.key}>
              <a
                href={range.href}
                target="_blank"
                rel="noopener"
                className="group block rounded-2xl"
              >
                {/* Hairline frame so white background product shots keep their shape on the white page. */}
                <span className="block overflow-hidden rounded-2xl border border-border bg-surface">
                  <Image
                    src={rangeImages[range.key]}
                    alt={range.alt}
                    placeholder="blur"
                    sizes="(min-width: 1024px) 400px, 50vw"
                    className="aspect-square w-full object-cover transition-transform duration-500 ease-brand group-hover:scale-102 motion-reduce:group-hover:scale-100"
                  />
                </span>
                <span className="mt-3 flex items-start justify-between gap-2 sm:mt-4 sm:gap-4">
                  <span className="title-3 text-foreground transition-colors duration-300 ease-brand group-hover:text-brand-primary sm:title-2">
                    {range.title}
                  </span>
                  <ArrowUpRight className="size-5 text-brand-primary" />
                </span>
                <span className="mt-1 block caption-4 text-muted sm:body-6">{range.items}</span>
                <span className="sr-only"> (opens the BigTree catalogue in a new tab)</span>
              </a>
            </li>
          ))}
        </ul>
      </section>

      {/* Project types */}
      <section aria-labelledby="sectors-heading" className={`${section} pt-16 pb-20`}>
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 id="sectors-heading" className="heading-4 text-foreground lg:heading-3">
              Furniture by project type
            </h2>
            <p className="mt-4 max-w-sm body-3 text-muted">
              Product ranges and specification guidance for hotel, restaurant and office projects.
            </p>
          </div>
          <ul className="divide-y divide-border border-y border-border lg:col-span-8">
            {sectorLinks.map((sector) => (
              <li key={sector.href}>
                <MaybeLink
                  href={sector.href}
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
          Specification support
        </h2>
        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-3xl bg-brand-background p-6 sm:p-10">
            <h3 className="heading-5 text-foreground">Finishes and upholstery</h3>
            <p className="mt-3 max-w-xl body-3 text-muted">
              Many pieces are listed in several upholstery fabrics and leathers. The catalogue also
              includes braid patterns for seating and table tops in lava stone and terrazzo.
            </p>
          </div>
          <div className="flex flex-col items-start rounded-3xl border border-border bg-surface p-6 sm:p-10">
            <h3 className="heading-5 text-foreground">CAD, 3D and specification files</h3>
            <p className="mt-3 max-w-xl body-3 text-muted">
              Designers and architects can request DWG, SKP, RFA and PDF specification files for
              design development.
            </p>
            <a
              href={cadRequestHref}
              target="_blank"
              rel="noopener"
              className={`${buttonClasses("secondary")} mt-6`}
            >
              Request files on WhatsApp
            </a>
          </div>
        </div>
      </section>

      <FaqSection heading="Questions about commercial furniture" items={faqItems} />

      {/* Final call to action */}
      <section aria-labelledby="final-cta-heading" className={`${section} pt-4 pb-24`}>
        <div className="rounded-3xl bg-brand-tint p-6 sm:p-10 lg:p-16">
          <h2
            id="final-cta-heading"
            className="max-w-170 heading-4 text-brand-primary sm:heading-3"
          >
            Furnishing a hotel, restaurant or office?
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
