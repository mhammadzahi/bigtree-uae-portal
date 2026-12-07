import type { Metadata } from "next";
import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { materialRanges } from "@/config/materials";
import { pages } from "@/config/pages";
import { serviceAreaText, serviceCountriesText, site } from "@/config/site";
import { JsonLd, collectionPageJsonLd, type FaqItem } from "@/lib/json-ld";
import { pageMetadata } from "@/lib/seo";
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

export const metadata: Metadata = pageMetadata(pages.materials);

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

// Every answer uses facts from the catalogue or confirmed business details only.
const faqItems: FaqItem[] = [
  {
    question: "What interior materials does BigTree supply?",
    answer:
      "Upholstery and drapery fabrics, leathers, trimmings, wallcoverings, lighting, rugs, decorative objects and hospitality accessories for hotel, restaurant and office projects.",
  },
  {
    question: "Which upholstery fabrics are available?",
    answer:
      "The fabric catalogue includes velvet, bouclé, chenille, jacquard, mélange, woven, plain, dobby and leno weaves, wool effect, knitted, stretch and microfiber fabrics, faux leather, suede and outdoor fabrics.",
  },
  {
    question: "Does BigTree supply blackout curtain fabrics?",
    answer:
      "Yes. The drapery range includes blackout and dimout fabrics, alongside voiles and nets.",
  },
  {
    question: "Which types of leather does BigTree supply?",
    answer:
      "Pure aniline, semi aniline, pigmented and printed, laminated and embossed, and velvet leathers.",
  },
  {
    question: "Does BigTree supply outdoor lighting?",
    answer:
      "Yes. The lighting catalogue includes bollard, flood, wall, in ground, step and path and rechargeable lights for outdoor areas, alongside architectural planters with integrated lighting.",
  },
  {
    question: "Are material prices published?",
    answer:
      "No. Pricing is confirmed per project in a quotation. Send the material references, quantities and project location to receive one.",
  },
  {
    question: "Where can I see every material?",
    answer: `The full BigTree catalogue is on the BigTree Group website at ${catalogueHome}. Each material is listed under a product name or colour code: include these in your enquiry.`,
  },
  {
    question: "Which countries does BigTree supply materials to?",
    answer: `BigTree serves projects across the GCC, including the ${serviceAreaText()}.`,
  },
];

const section = "mx-auto max-w-7xl px-4 sm:px-6 lg:px-8";

export default function MaterialsPage() {
  return (
    <>
      <JsonLd
        data={collectionPageJsonLd({
          ...pages.materials,
          items: materialRanges.map((range) => ({
            name: range.title,
            description: range.items,
            url: range.href,
          })),
        })}
      />
      {/* Hero */}
      <section className={`${section} pt-8 pb-20 lg:pb-24`}>
        <Breadcrumbs items={[{ name: "Materials", path: pages.materials.path }]} />
        <div className="mt-8 grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="caption-1 text-brand-primary">Materials</p>
            <h1 className="mt-4 max-w-170 heading-3 text-brand-primary sm:heading-2">
              Fabrics, leathers, lighting and interior materials
            </h1>
            <p className="mt-6 max-w-170 body-7 text-muted">
              Upholstery and drapery fabrics, leathers, trimmings, wallcoverings, lighting, rugs and
              decorative objects from the{" "}
              <a
                href={site.groupWebsite}
                target="_blank"
                rel="noopener"
                className="text-brand-primary underline underline-offset-4"
              >
                BigTree Group
              </a>{" "}
              catalogue, for hotel, restaurant and office projects in the {serviceCountriesText()}.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
              <QuoteLink />
              <ContactLink />
            </div>
          </div>
          <figure className="lg:col-span-5">
            <Image
              src={heroImage}
              alt="Blue upholstered sofa with pink and blue cushions in a dark panelled interior"
              placeholder="blur"
              preload
              sizes="(min-width: 1280px) 500px, (min-width: 1024px) 40vw, 100vw"
              className="aspect-4/3 w-full rounded-2xl object-cover"
            />
            <figcaption className="mt-3 caption-5 text-muted">
              From the BigTree fabrics collection
            </figcaption>
          </figure>
        </div>
      </section>

      <RangeSection
        heading="Material ranges"
        intro="Each range opens in the full BigTree catalogue, where you can browse every material and note its name or colour code for your enquiry."
        allHref={catalogueHome}
        allLabel="Browse the full catalogue"
        ranges={materialRanges}
        images={rangeImages}
      />

      {/* Specification support */}
      <section aria-labelledby="spec-heading" className={`${section} pt-4 pb-6`}>
        <h2 id="spec-heading" className="sr-only">
          Specifying materials
        </h2>
        <div className="grid gap-6 md:grid-cols-2">
          <div className="flex flex-col items-start rounded-3xl bg-brand-background p-6 sm:p-10">
            <h3 className="heading-5 text-foreground">Fabrics and leathers on BigTree furniture</h3>
            <p className="mt-3 max-w-xl body-3 text-muted">
              Many seating and bedroom pieces in the furniture range are listed in several
              upholstery fabrics and leathers.
            </p>
            <Link href={pages.commercialFurniture.path} className={`${textLinkClasses} mt-6`}>
              View commercial furniture
              <ArrowRight />
            </Link>
          </div>
          <div className="flex flex-col items-start rounded-3xl border border-border bg-surface p-6 sm:p-10">
            <h3 className="heading-5 text-foreground">Quoting material references</h3>
            <p className="mt-3 max-w-xl body-3 text-muted">
              Each material in the catalogue is listed under a product name or colour code. Include
              these with the quantities and project location in your enquiry.
            </p>
            <Link href={pages.contact.path} className={`${buttonClasses("secondary")} mt-6`}>
              Send project details
            </Link>
          </div>
        </div>
      </section>

      <FaqSection heading="Questions about interior materials" items={faqItems} />

      {/* Final call to action */}
      <section aria-labelledby="final-cta-heading" className={`${section} pt-4 pb-24`}>
        <div className="rounded-3xl bg-brand-tint p-6 sm:p-10 lg:p-16">
          <h2
            id="final-cta-heading"
            className="max-w-170 heading-4 text-brand-primary sm:heading-3"
          >
            Specifying materials for a hotel, restaurant or office?
          </h2>
          <p className="mt-4 max-w-xl body-3 text-foreground">
            Send the material references, quantities and project location, and BigTree&apos;s team
            will follow up with options and a quotation.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
            <QuoteLink />
            <ContactLink />
            <Link href={pages.commercialFurniture.path} className={textLinkClasses}>
              Commercial furniture
              <ArrowRight />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
