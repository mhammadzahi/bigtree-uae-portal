import type { Metadata } from "next";
import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { isLive, pages } from "@/config/pages";
import {
  formattedAddress,
  sectorLinks,
  serviceAreaText,
  serviceCountriesText,
  site,
  whatsappHref,
} from "@/config/site";
import type { FaqItem } from "@/lib/json-ld";
import { pageMetadata } from "@/lib/seo";
import { FaqSection } from "@/components/faq-section";
import { buttonClasses } from "@/components/button";
import { ContactLink, QuoteLink } from "@/components/cta-links";
import { ArrowRight } from "@/components/icons";
import { MaybeLink } from "@/components/maybe-link";
import { Placeholder } from "@/components/placeholder";
import { TaglineReveal } from "@/components/tagline-reveal";
import heroImage from "@/assets/catalogue/outdoor-lighting-olive-tree-planter.webp";
import fabricsImage from "@/assets/catalogue/upholstery-fabric-swatches.webp";
import rugImage from "@/assets/catalogue/rug-in-living-area-interior.webp";
import furnitureImage from "@/assets/catalogue/modular-sofa-seating.webp";
import leatherImage from "@/assets/catalogue/yellow-upholstery-leather-hide.webp";
import objectsImage from "@/assets/catalogue/sculptural-decorative-objects.webp";
import pendantImage from "@/assets/catalogue/ceramic-and-wood-pendant-light.webp";

export const metadata: Metadata = pageMetadata(pages.home);

const { contact } = site;

// Every answer uses confirmed facts only. Contact details come from site config.
const faqItems: FaqItem[] = [
  {
    question: "What does BigTree supply for commercial projects in the UAE and GCC?",
    answer:
      "BigTree supplies commercial furniture, upholstery and drapery fabrics, leathers, lighting, floor coverings and decorative objects for hotel, restaurant and office projects in the United Arab Emirates and across the GCC.",
  },
  {
    question: "Which GCC countries and cities does BigTree serve?",
    answer: `BigTree serves projects across the GCC, including the ${serviceAreaText()}.`,
  },
  {
    question: "Where is BigTree's office in the UAE?",
    answer: `BigTree's UAE office is at ${formattedAddress()}.`,
  },
  {
    question: "How do I request a quotation for a project in the UAE or GCC?",
    answer: `Send your project details on WhatsApp at ${contact.whatsapp}, through the contact form at bigtree.ae/contact, by phone on ${contact.phone} or by email to ${contact.email}.`,
  },
  {
    question: "What information should a quotation request include?",
    answer:
      "The project type, product categories, product references if available, quantities, the project city and country, your requirements and the preferred delivery date.",
  },
  {
    question: "Are prices published on the website?",
    answer: "No. Pricing is confirmed per project in a quotation and is not published online.",
  },
  {
    question: "Who does BigTree work with?",
    answer:
      "Architects, interior designers, procurement teams and interior contractors working on hotel, restaurant and office projects in the UAE and across the GCC.",
  },
];

const cadHref = "/resources/cad-3d-models/";
const cadRequestHref =
  whatsappHref("Hello BigTree, I would like to request CAD and 3D files for a project.") ??
  "/contact/";

const sectors = [
  {
    ...sectorLinks[0],
    summary:
      "Guest rooms, lobbies, all day dining and public areas for hotel and serviced apartment projects.",
  },
  {
    ...sectorLinks[1],
    summary:
      "Dining chairs, bar stools, banquettes and tables for restaurants, cafés and F&B outlets.",
  },
  {
    ...sectorLinks[2],
    summary: "Workstations, meeting and collaboration furniture for corporate fit outs.",
  },
];

type Range = {
  title: string;
  items: string;
  href: string;
  image: StaticImageData;
  alt: string;
};

// Ranges and images come from the current BigTree catalogue (bigtree-group.com).
const ranges: Range[] = [
  {
    title: "Furniture",
    items: "Seating, tables, fixtures, storage and outdoor furniture",
    href: "/commercial-furniture/",
    image: furnitureImage,
    alt: "Modular sofa with ribbed cushions in yellow, green and grey around a timber side unit",
  },
  {
    title: "Leathers",
    items: "Pure aniline, semi aniline, pigmented, printed and embossed",
    href: "/materials/",
    image: leatherImage,
    alt: "Yellow upholstery leather hide draped over a stepladder",
  },
  {
    title: "Upholstery and drapery fabrics",
    items: "Drapery, jacquard, chenille, bouclé, faux leather, plain and dobby weaves",
    href: "/materials/",
    image: fabricsImage,
    alt: "Fanned upholstery fabric swatches in neutral, red, purple and navy tones",
  },
  {
    title: "Objects and accessories",
    items: "Decorative objects, HoReCa accessories, bed and bath, tableware",
    href: "/materials/",
    image: objectsImage,
    alt: "Black sculptural objects on a stone plinth against a timber wall",
  },
  {
    title: "Lighting",
    items: "Pendants, floor and table lamps, ceiling mounts, bollard, flood and in ground lights",
    href: "/materials/",
    image: pendantImage,
    alt: "Pendant light with a stacked ceramic and wood shade",
  },
  {
    title: "Floor coverings",
    items: "Rugs",
    href: "/materials/",
    image: rugImage,
    alt: "Abstract green and white rug beneath a cream sofa on a polished concrete floor",
  },
];

const steps = [
  {
    title: "Share your project",
    body: "Tell us the project type, product categories, quantities, location and timeline. Product references and drawings help.",
  },
  {
    title: "Requirements review",
    body: "BigTree's team reviews your brief, confirms specifications and identifies suitable products and materials.",
  },
  {
    title: "Quotation and follow up",
    body: "We follow up with options and a project quotation. Pricing is always confirmed per project, never estimated online.",
  },
];

const section = "mx-auto max-w-7xl px-4 sm:px-6 lg:px-8";

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className={`${section} pt-12 pb-20 lg:pt-16 lg:pb-24`}>
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="caption-1 text-brand-primary">
              Commercial interiors in the UAE and the GCC
            </p>
            <h1 className="mt-4 max-w-170 heading-3 text-brand-primary sm:heading-2 xl:heading-1">
              <span className="block">Commercial furniture and interior materials</span>{" "}
              <span className="block">for UAE and GCC projects</span>
            </h1>
            <p className="mt-6 max-w-170 body-7 text-muted">
              Furniture, upholstery fabrics, leathers, lighting and floor coverings for hotels,
              restaurants and workplaces in the {serviceCountriesText()}, supplied to architects,
              interior designers, procurement teams and interior contractors.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
              <QuoteLink />
              <ContactLink />
            </div>
            <p className="mt-8">
              <Placeholder label="proof point, such as project references or client logos" />
            </p>
          </div>

          <figure className="lg:col-span-5">
            <Image
              src={heroImage}
              alt="Olive tree in a round concrete planter with an integrated light ring, in a modern courtyard"
              placeholder="blur"
              preload
              sizes="(min-width: 1280px) 500px, (min-width: 1024px) 40vw, 100vw"
              className="aspect-4/5 w-full rounded-2xl object-cover"
            />
            <figcaption className="mt-3 caption-5 text-muted">
              From the BigTree lighting collection
            </figcaption>
          </figure>
        </div>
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
            {sectors.map((sector) => (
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

      {/* Tagline */}
      <section aria-label="What BigTree supplies" className={`${section} py-24`}>
        <TaglineReveal
          lines={[
            "Furniture, fabrics and lighting",
            "for hotels, restaurants and offices,",
            "requested in one project enquiry.",
          ]}
        />
      </section>

      {/* Product ranges */}
      <section aria-labelledby="ranges-heading" className={`${section} pt-16 pb-20`}>
        <h2 id="ranges-heading" className="heading-4 text-foreground lg:heading-3">
          Product ranges
        </h2>
        <p className="mt-4 max-w-xl body-3 text-muted">
          Selected from the BigTree catalogue of furniture, materials and accessories.
        </p>
        <ul className="mt-12 gap-6 sm:columns-2 lg:columns-3">
          {ranges.map((range) => (
            <li key={range.title} className="mb-10 break-inside-avoid">
              <MaybeLink href={range.href} className="block rounded-2xl">
                {/* Hairline frame so white background product shots keep their shape on the white page. */}
                <span className="block overflow-hidden rounded-2xl border border-border bg-surface">
                  <Image
                    src={range.image}
                    alt={range.alt}
                    placeholder="blur"
                    sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"
                    className="w-full transition-transform duration-500 ease-brand group-hover:scale-102 motion-reduce:group-hover:scale-100"
                  />
                </span>
                <span className="mt-4 flex items-center justify-between gap-4">
                  <span className="title-2 text-foreground transition-colors duration-300 ease-brand group-hover:text-brand-primary">
                    {range.title}
                  </span>
                  {isLive(range.href) && <ArrowRight className="text-brand-primary" />}
                </span>
                <span className="mt-1 block body-6 text-muted">{range.items}</span>
              </MaybeLink>
            </li>
          ))}
        </ul>
      </section>

      {/* How enquiries work */}
      <section aria-labelledby="process-heading" className={`${section} pt-16 pb-20`}>
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 id="process-heading" className="heading-4 text-foreground lg:heading-3">
              How project enquiries work
            </h2>
          </div>
          <ol className="rounded-3xl bg-brand-background p-6 sm:p-10 lg:col-span-8">
            {steps.map((step, i) => (
              <li
                key={step.title}
                className="grid grid-cols-[3rem_1fr] gap-4 py-6 first:pt-0 last:pb-0 sm:grid-cols-[4rem_1fr]"
              >
                <span aria-hidden="true" className="heading-5 text-brand-primary tabular-nums">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="title-1 text-foreground">{step.title}</h3>
                  <p className="mt-2 max-w-xl body-3 text-muted">{step.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* CAD and 3D resources */}
      <section aria-labelledby="resources-heading" className={`${section} pt-4 pb-6`}>
        <div className="flex flex-col gap-6 rounded-3xl border border-border bg-surface p-6 sm:p-10 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 id="resources-heading" className="heading-5 text-foreground sm:heading-4">
              CAD, 3D and specification files
            </h2>
            <p className="mt-3 max-w-xl body-3 text-muted">
              Designers and architects can request DWG, SKP, RFA and PDF specification files for
              design development.
            </p>
          </div>
          {isLive(cadHref) ? (
            <Link href={cadHref} className={`${buttonClasses("secondary")} shrink-0`}>
              Browse CAD and 3D resources
            </Link>
          ) : (
            <a
              href={cadRequestHref}
              target="_blank"
              rel="noopener noreferrer"
              className={`${buttonClasses("secondary")} shrink-0`}
            >
              Request files on WhatsApp
            </a>
          )}
        </div>
      </section>

      <FaqSection heading="Questions about UAE and GCC projects" items={faqItems} />

      {/* Final call to action */}
      <section aria-labelledby="final-cta-heading" className={`${section} pt-4 pb-24`}>
        <div className="rounded-3xl bg-brand-tint p-6 sm:p-10 lg:p-16">
          <h2
            id="final-cta-heading"
            className="max-w-170 heading-4 text-brand-primary sm:heading-3"
          >
            Planning a hotel, restaurant or office project?
          </h2>
          <p className="mt-4 max-w-xl body-3 text-foreground">
            Send your requirements and BigTree&apos;s team will follow up with options and a
            quotation.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
            <QuoteLink />
            <ContactLink />
          </div>
        </div>
      </section>
    </>
  );
}
