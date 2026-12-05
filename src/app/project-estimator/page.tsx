import type { Metadata } from "next";
import { pages } from "@/config/pages";
import { pageMetadata } from "@/lib/seo";
import { turnstileSiteKey } from "@/lib/turnstile";
import { gccCountries, otherCountries } from "@/lib/enquiry/countries";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { EstimatorForm } from "./estimator-form";

export const metadata: Metadata = pageMetadata(pages.estimator);

const steps = [
  {
    title: "Describe your project",
    body: "Choose the industry, the number of seats or rooms and the style.",
  },
  { title: "Tell us where to reply", body: "Your company name, work email and WhatsApp number." },
  {
    title: "Receive your estimate",
    body: "BigTree's team follows up with your estimate and the product spec package.",
  },
];

export default function EstimatorPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 pt-8 pb-24 sm:px-6 lg:px-8">
      <Breadcrumbs items={[{ name: "Project estimator", path: pages.estimator.path }]} />

      <div className="mt-8 grid gap-12 lg:grid-cols-12 lg:grid-rows-[auto_1fr] lg:gap-x-16">
        <div className="lg:col-span-5">
          <h1 className="heading-3 text-brand-primary sm:heading-2">Project estimator</h1>
          <p className="mt-4 max-w-xl body-7 text-muted">
            Plan the furniture budget for a café, restaurant, hotel or office project in the UAE and
            across the GCC. Answer three questions to request your estimate.
          </p>
        </div>

        <div className="lg:col-span-7 lg:row-span-2">
          <EstimatorForm
            gccCountries={gccCountries}
            otherCountries={otherCountries}
            turnstileSiteKey={turnstileSiteKey()}
          />
        </div>

        <section
          aria-labelledby="how-heading"
          className="self-start rounded-2xl bg-brand-background p-6 lg:col-span-5"
        >
          <h2 id="how-heading" className="title-1 text-brand-primary">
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
  );
}
