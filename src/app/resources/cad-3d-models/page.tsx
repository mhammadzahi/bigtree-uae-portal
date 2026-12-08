import type { Metadata } from "next";
import Link from "next/link";
import { furnitureCatalogueUrl } from "@/config/furniture";
import { articles } from "@/config/insights";
import { pages } from "@/config/pages";
import { site } from "@/config/site";
import { fileFormats } from "@/lib/cad/options";
import { gccCountries, otherCountries } from "@/lib/enquiry/countries";
import type { FaqItem } from "@/lib/json-ld";
import { pageMetadata } from "@/lib/seo";
import { turnstileSiteKey } from "@/lib/turnstile";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { textLinkClasses } from "@/components/button";
import { ContactLink, QuoteLink } from "@/components/cta-links";
import { FaqSection } from "@/components/faq-section";
import { ArrowRight } from "@/components/icons";
import { CadForm } from "./cad-form";

export const metadata: Metadata = pageMetadata(pages.cad);

const formatList = fileFormats.map((f) => f.label);
const formatsText = `${formatList.slice(0, -1).join(", ")} and ${formatList.at(-1)}`;

// Every answer uses confirmed facts only.
const faqItems: FaqItem[] = [
  {
    question: "Which CAD and 3D file formats can I request?",
    answer: `${formatsText}: 2D drawings for AutoCAD, 3D models for SketchUp, Revit families and PDF specification sheets. Our sales team sends the files available for each product you list.`,
  },
  {
    question: "How do I receive the files?",
    answer:
      "Our sales team sends them by email to the address in your request. Every request receives a reference number.",
  },
  {
    question: "How do I find the product names?",
    answer: `Browse the BigTree catalogue at ${site.groupWebsite}/ and copy each product's name or page link into your request.`,
  },
  {
    question: "Can I request files for several products at once?",
    answer:
      "Yes. List every product in one request, one per line, and choose the formats you need.",
  },
  {
    question: "Can I also request a quotation?",
    answer: `Yes. Send your project details on WhatsApp at ${site.contact.whatsapp} or through the contact form at bigtree.ae/contact.`,
  },
];

const steps = [
  {
    title: "Find the products",
    body: "Browse the BigTree catalogue and note the product names or page links.",
  },
  {
    title: "Send your request",
    body: "Choose the file formats you need and list the products.",
  },
  {
    title: "Receive the files by email",
    body: "Our sales team emails you the files available for each product.",
  },
];

const briefGuide = articles.find((a) => a.path === "/insights/how-to-brief-a-project-quotation/");

const section = "mx-auto max-w-7xl px-4 sm:px-6 lg:px-8";

export default function CadPage() {
  return (
    <>
      <div className={`${section} pt-8 pb-20`}>
        <Breadcrumbs items={[{ name: "CAD and 3D files", path: pages.cad.path }]} />

        <div className="mt-8 grid gap-12 lg:grid-cols-12 lg:grid-rows-[auto_1fr] lg:gap-x-16">
          <div className="lg:col-span-5">
            <p className="caption-1 text-brand-primary">CAD and 3D resources</p>
            <h1 className="mt-4 heading-3 text-brand-primary sm:heading-2">
              CAD and 3D files for BigTree products
            </h1>
            <p className="mt-6 body-7 text-muted">
              Request DWG drawings, SketchUp models, Revit families and PDF specification sheets for
              products in the{" "}
              <a
                href={furnitureCatalogueUrl}
                target="_blank"
                rel="noopener"
                className="text-brand-primary underline underline-offset-4"
              >
                BigTree catalogue
              </a>
              . Our sales team emails you the files available for each product.
            </p>

            <h2 className="mt-10 title-1 text-foreground">File formats</h2>
            <dl className="mt-4 divide-y divide-border border-y border-border">
              {fileFormats.map((format) => (
                <div key={format.value} className="grid grid-cols-[4rem_1fr] gap-4 py-3">
                  <dt className="title-2 text-brand-primary">{format.label}</dt>
                  <dd className="body-5 text-muted">{format.detail}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="lg:col-span-7 lg:row-span-2">
            <CadForm
              gccCountries={gccCountries}
              otherCountries={otherCountries}
              turnstileSiteKey={turnstileSiteKey()}
            />
          </div>

          <section
            aria-labelledby="steps-heading"
            className="rounded-2xl bg-brand-background p-6 lg:col-span-5"
          >
            <h2 id="steps-heading" className="title-1 text-brand-primary">
              How it works
            </h2>
            <ol className="mt-6">
              {steps.map((step, i) => (
                <li key={step.title} className="relative flex gap-4 pb-6 last:pb-0">
                  {i < steps.length - 1 && (
                    <span
                      aria-hidden="true"
                      className="absolute top-8 bottom-0 left-4 w-px -translate-x-1/2 bg-border-strong"
                    />
                  )}
                  <span className="relative flex size-8 shrink-0 items-center justify-center rounded-full bg-brand-primary title-4 text-on-brand tabular-nums">
                    {i + 1}
                  </span>
                  <div className="pt-1">
                    <p className="title-3 text-foreground">{step.title}</p>
                    <p className="mt-1 body-6 text-muted">{step.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </section>
        </div>
      </div>

      {/* Where to find products */}
      <section aria-labelledby="browse-heading" className={`${section} pb-6`}>
        <div className="flex flex-col gap-6 rounded-3xl border border-border bg-surface p-6 sm:p-10 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 id="browse-heading" className="heading-5 text-foreground sm:heading-4">
              Not sure which products yet?
            </h2>
            <p className="mt-3 max-w-xl body-3 text-muted">
              Start from the furniture and material ranges, then come back with the product names.
            </p>
          </div>
          <div className="flex shrink-0 flex-col gap-3">
            <Link href={pages.commercialFurniture.path} className={textLinkClasses}>
              Commercial furniture
              <ArrowRight />
            </Link>
            <Link href={pages.materials.path} className={textLinkClasses}>
              Fabrics, leathers and lighting
              <ArrowRight />
            </Link>
            {briefGuide && (
              <Link href={briefGuide.path} className={textLinkClasses}>
                How to brief a quotation
                <ArrowRight />
              </Link>
            )}
          </div>
        </div>
      </section>

      <FaqSection heading="Questions about CAD and 3D files" items={faqItems} />

      {/* Final call to action */}
      <section aria-labelledby="final-cta-heading" className={`${section} pt-4 pb-24`}>
        <div className="rounded-3xl bg-brand-tint p-6 sm:p-10 lg:p-16">
          <h2
            id="final-cta-heading"
            className="max-w-170 heading-4 text-brand-primary sm:heading-3"
          >
            Need a quotation as well?
          </h2>
          <p className="mt-4 max-w-xl body-3 text-foreground">
            Send the products, quantities and project location, and BigTree&apos;s team will follow
            up with options and a quotation.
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
