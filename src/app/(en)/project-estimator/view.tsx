import { pages } from "@/config/pages";
import type { Locale } from "@/i18n/config";
import { turnstileSiteKey } from "@/lib/turnstile";
import { countryLists } from "@/lib/enquiry/countries";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { estimatorCopy } from "./copy";
import { EstimatorForm } from "./estimator-form";

/** The project estimator page in either language. */
export function EstimatorView({ locale }: { locale: Locale }) {
  const t = estimatorCopy[locale];
  const { gcc, other } = countryLists[locale];
  return (
    <div className="mx-auto max-w-7xl px-4 pt-8 pb-24 sm:px-6 lg:px-8">
      <Breadcrumbs items={[{ name: t.breadcrumb, path: pages.estimator.path }]} locale={locale} />

      <div className="mt-8 grid gap-12 lg:grid-cols-12 lg:grid-rows-[auto_1fr] lg:gap-x-16">
        <div className="lg:col-span-5">
          <h1 className="heading-3 text-brand-primary sm:heading-2">{t.headline}</h1>
          <p className="mt-4 max-w-xl body-7 text-muted">{t.intro}</p>
        </div>

        <div className="lg:col-span-7 lg:row-span-2">
          <EstimatorForm
            gccCountries={gcc}
            otherCountries={other}
            turnstileSiteKey={turnstileSiteKey()}
            locale={locale}
          />
        </div>

        <section
          aria-labelledby="how-heading"
          className="self-start rounded-2xl bg-brand-background p-6 lg:col-span-5"
        >
          <h2 id="how-heading" className="title-1 text-brand-primary">
            {t.stepsHeading}
          </h2>
          <ol className="mt-6">
            {t.steps.map((step, i) => (
              <li key={step.title} className="relative flex gap-4 pb-6 last:pb-0">
                {i < t.steps.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="absolute start-4 top-8 bottom-0 w-px -translate-x-1/2 bg-border-strong rtl:translate-x-1/2"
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
