import Link from "next/link";
import { furnitureCatalogueUrl } from "@/config/furniture";
import { articles } from "@/config/insights";
import { pages } from "@/config/pages";
import { site } from "@/config/site";
import { listText, localizePath, ltr, type Locale } from "@/i18n/config";
import { fileFormats } from "@/lib/cad/options";
import { countryLists } from "@/lib/enquiry/countries";
import { turnstileSiteKey } from "@/lib/turnstile";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { textLinkClasses } from "@/components/button";
import { ContactLink, QuoteLink } from "@/components/cta-links";
import { FaqSection } from "@/components/faq-section";
import { ArrowRight } from "@/components/icons";
import { CadForm } from "./cad-form";
import { cadCopy } from "./copy";

const briefGuide = articles.find((a) => a.path === "/insights/how-to-brief-a-project-quotation/");

const section = "mx-auto max-w-7xl px-4 sm:px-6 lg:px-8";

/** The CAD and 3D page in either language. */
export function CadView({ locale }: { locale: Locale }) {
  const t = cadCopy[locale];
  const whatsapp = `${site.contact.whatsapp}`;
  const faqItems = t.faq({
    formats: listText(
      fileFormats.map((f) => f.label),
      locale,
    ),
    catalogue: site.groupWebsite,
    // Phone numbers stay left to right inside Arabic sentences.
    whatsapp: locale === "ar" ? ltr(whatsapp) : whatsapp,
  });
  const { gcc, other } = countryLists[locale];
  return (
    <>
      <div className={`${section} pt-8 pb-20`}>
        <Breadcrumbs items={[{ name: t.breadcrumb, path: pages.cad.path }]} locale={locale} />

        <div className="mt-8 grid gap-12 lg:grid-cols-12 lg:grid-rows-[auto_1fr] lg:gap-x-16">
          <div className="lg:col-span-5">
            <p className="caption-1 text-brand-primary">{t.eyebrow}</p>
            <h1 className="mt-4 heading-3 text-brand-primary sm:heading-2">{t.headline}</h1>
            <p className="mt-6 body-7 text-muted">
              {t.introBefore}
              <a
                href={furnitureCatalogueUrl}
                target="_blank"
                rel="noopener"
                className="text-brand-primary underline underline-offset-4"
              >
                {t.introLink}
              </a>
              {t.introAfter}
            </p>

            <h2 className="mt-10 title-1 text-foreground">{t.formatsHeading}</h2>
            <dl className="mt-4 divide-y divide-border border-y border-border">
              {fileFormats.map((format) => (
                <div key={format.value} className="grid grid-cols-[4rem_1fr] gap-4 py-3">
                  <dt className="title-2 text-brand-primary">{format.label}</dt>
                  <dd className="body-5 text-muted">
                    {locale === "ar" ? format.ar.detail : format.detail}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="lg:col-span-7 lg:row-span-2">
            <CadForm
              gccCountries={gcc}
              otherCountries={other}
              turnstileSiteKey={turnstileSiteKey()}
              locale={locale}
            />
          </div>

          <section
            aria-labelledby="steps-heading"
            className="rounded-2xl bg-brand-background p-6 lg:col-span-5"
          >
            <h2 id="steps-heading" className="title-1 text-brand-primary">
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

      {/* Where to find products */}
      <section aria-labelledby="browse-heading" className={`${section} pb-6`}>
        <div className="flex flex-col gap-6 rounded-3xl border border-border bg-surface p-6 sm:p-10 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 id="browse-heading" className="heading-5 text-foreground sm:heading-4">
              {t.browseHeading}
            </h2>
            <p className="mt-3 max-w-xl body-3 text-muted">{t.browseBody}</p>
          </div>
          <div className="flex shrink-0 flex-col gap-3">
            <Link
              href={localizePath(pages.commercialFurniture.path, locale)}
              className={textLinkClasses}
            >
              {t.browseFurniture}
              <ArrowRight />
            </Link>
            <Link href={localizePath(pages.materials.path, locale)} className={textLinkClasses}>
              {t.browseMaterials}
              <ArrowRight />
            </Link>
            {briefGuide && (
              <Link href={localizePath(briefGuide.path, locale)} className={textLinkClasses}>
                {t.browseGuide}
                <ArrowRight />
              </Link>
            )}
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
          </div>
        </div>
      </section>
    </>
  );
}
