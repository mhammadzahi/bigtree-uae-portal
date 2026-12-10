import { pages } from "@/config/pages";
import { formattedAddress, officeMapUrl, site } from "@/config/site";
import type { Locale } from "@/i18n/config";
import { turnstileSiteKey } from "@/lib/turnstile";
import { countryLists } from "@/lib/enquiry/countries";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { QuoteLink } from "@/components/cta-links";
import { ArrowRight, ChatIcon, MailIcon, PhoneIcon, PinIcon } from "@/components/icons";
import { contactCopy } from "./copy";
import { EnquiryForm } from "./enquiry-form";

const iconBadge =
  "flex size-10 shrink-0 items-center justify-center rounded-full bg-brand-tint text-brand-primary";

/** A secondary contact method: the whole card is the link. */
function ContactCard({
  href,
  icon,
  label,
  value,
  ltr = false,
}: {
  href: string;
  icon: React.ReactNode;
  label: string;
  value: string;
  /** Phone numbers and emails read left to right, also on Arabic pages. */
  ltr?: boolean;
}) {
  return (
    <a
      href={href}
      className="group flex items-center gap-4 rounded-2xl border border-border bg-surface p-4 transition-colors duration-300 ease-brand hover:border-brand-primary hover:bg-brand-background"
    >
      <span className={iconBadge}>{icon}</span>
      <span className="min-w-0">
        <span className="block caption-4 text-muted">{label}</span>
        <span
          dir={ltr ? "ltr" : undefined}
          className="block truncate body-5 text-foreground group-hover:text-brand-primary"
        >
          {value}
        </span>
      </span>
    </a>
  );
}

/** The contact page in either language. */
export function ContactView({ locale }: { locale: Locale }) {
  const t = contactCopy[locale];
  const { contact } = site;
  const address = formattedAddress(locale);
  const rtl = locale === "ar";
  const { gcc, other } = countryLists[locale];

  return (
    <div className="mx-auto max-w-7xl px-4 pt-8 pb-24 sm:px-6 lg:px-8">
      <Breadcrumbs items={[{ name: t.breadcrumb, path: pages.contact.path }]} locale={locale} />

      {/* Mobile order: intro and contact options, then the form, then the steps. */}
      <div className="mt-8 grid gap-12 lg:grid-cols-12 lg:grid-rows-[auto_1fr] lg:gap-x-16">
        <div className="lg:col-span-5">
          <h1 className="heading-3 text-brand-primary sm:heading-2">{t.headline}</h1>
          <p className="mt-4 max-w-xl body-7 text-muted">{t.intro}</p>

          <div className="mt-8 space-y-3">
            {/* WhatsApp is the primary route to a quotation, so it leads. */}
            <div
              data-surface="brand"
              className="rounded-2xl bg-brand-primary p-6 text-on-brand shadow-soft"
            >
              <div className="flex items-center gap-4">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-on-brand/10">
                  <ChatIcon />
                </span>
                <div>
                  <p className="caption-4 text-on-brand-muted">{t.fastest}</p>
                  <p dir={rtl ? "ltr" : undefined} className="title-2 tabular-nums">
                    {contact.whatsapp}
                  </p>
                </div>
              </div>
              <QuoteLink variant="onBrand" className="group mt-6 w-full" locale={locale}>
                {t.quote}
                <ArrowRight />
              </QuoteLink>
            </div>

            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
              {contact.phone && (
                <ContactCard
                  href={`tel:${contact.phone.replace(/\s/g, "")}`}
                  icon={<PhoneIcon />}
                  label={t.callUs}
                  value={contact.phone}
                  ltr={rtl}
                />
              )}
              {contact.email && (
                <ContactCard
                  href={`mailto:${contact.email}`}
                  icon={<MailIcon />}
                  label={t.emailUs}
                  value={contact.email}
                  ltr={rtl}
                />
              )}
            </div>

            {address && (
              <div className="flex gap-4 rounded-2xl border border-border p-4">
                <span className={iconBadge}>
                  <PinIcon />
                </span>
                <div>
                  <p className="caption-4 text-muted">{t.office}</p>
                  <address className="mt-0.5 body-5 text-foreground not-italic">{address}</address>
                  <a
                    href={officeMapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group mt-2 inline-flex items-center gap-1 button-sm text-brand-primary underline-offset-4 hover:underline"
                  >
                    {t.directions}
                    <ArrowRight className="size-4" />
                  </a>
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="lg:col-span-7 lg:row-span-2">
          <EnquiryForm
            gccCountries={gcc}
            otherCountries={other}
            turnstileSiteKey={turnstileSiteKey()}
            locale={locale}
          />
        </div>

        <section
          aria-labelledby="next-heading"
          className="rounded-2xl bg-brand-background p-6 lg:col-span-5"
        >
          <h2 id="next-heading" className="title-1 text-brand-primary">
            {t.nextHeading}
          </h2>
          <ol className="mt-6">
            {t.steps.map((step, i) => (
              <li key={step.title} className="relative flex gap-4 pb-6 last:pb-0">
                {/* Connector line between the step markers. */}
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
