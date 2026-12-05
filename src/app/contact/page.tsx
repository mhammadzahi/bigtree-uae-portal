import type { Metadata } from "next";
import { pages } from "@/config/pages";
import { formattedAddress, site } from "@/config/site";
import { pageMetadata } from "@/lib/seo";
import { turnstileSiteKey } from "@/lib/turnstile";
import { gccCountries, otherCountries } from "@/lib/enquiry/countries";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { QuoteLink } from "@/components/cta-links";
import { ArrowRight, ChatIcon, MailIcon, PhoneIcon, PinIcon } from "@/components/icons";
import { EnquiryForm } from "./enquiry-form";

export const metadata: Metadata = pageMetadata(pages.contact);

const steps = [
  {
    title: "We review your brief",
    body: "Our team checks your requirements and confirms the specifications.",
  },
  {
    title: "We match products",
    body: "We identify suitable products and materials for your project.",
  },
  { title: "You receive a quotation", body: "We follow up with options and a project quotation." },
];

const iconBadge =
  "flex size-10 shrink-0 items-center justify-center rounded-full bg-brand-tint text-brand-primary";

/** A secondary contact method: the whole card is the link. */
function ContactCard({
  href,
  icon,
  label,
  value,
}: {
  href: string;
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <a
      href={href}
      className="group flex items-center gap-4 rounded-2xl border border-border bg-surface p-4 transition-colors duration-300 ease-brand hover:border-brand-primary hover:bg-brand-background"
    >
      <span className={iconBadge}>{icon}</span>
      <span className="min-w-0">
        <span className="block caption-4 text-muted">{label}</span>
        <span className="block truncate body-5 text-foreground group-hover:text-brand-primary">
          {value}
        </span>
      </span>
    </a>
  );
}

export default function ContactPage() {
  const { contact } = site;
  const address = formattedAddress();
  const directions =
    address && `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;

  return (
    <div className="mx-auto max-w-7xl px-4 pt-8 pb-24 sm:px-6 lg:px-8">
      <Breadcrumbs items={[{ name: "Contact", path: pages.contact.path }]} />

      {/* Mobile order: intro and contact options, then the form, then the steps. */}
      <div className="mt-8 grid gap-12 lg:grid-cols-12 lg:grid-rows-[auto_1fr] lg:gap-x-16">
        <div className="lg:col-span-5">
          <h1 className="heading-3 text-brand-primary sm:heading-2">Contact BigTree</h1>
          <p className="mt-4 max-w-xl body-7 text-muted">
            Furniture, fabrics, leathers and lighting for hotel, restaurant and office projects in
            the UAE and across the GCC.
          </p>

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
                  <p className="caption-4 text-on-brand-muted">Fastest way to a quotation</p>
                  <p className="title-2 tabular-nums">{contact.whatsapp}</p>
                </div>
              </div>
              <QuoteLink variant="onBrand" className="group mt-6 w-full">
                Request a quote on WhatsApp
                <ArrowRight />
              </QuoteLink>
            </div>

            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
              {contact.phone && (
                <ContactCard
                  href={`tel:${contact.phone.replace(/\s/g, "")}`}
                  icon={<PhoneIcon />}
                  label="Call us"
                  value={contact.phone}
                />
              )}
              {contact.email && (
                <ContactCard
                  href={`mailto:${contact.email}`}
                  icon={<MailIcon />}
                  label="Email us"
                  value={contact.email}
                />
              )}
            </div>

            {address && directions && (
              <div className="flex gap-4 rounded-2xl border border-border p-4">
                <span className={iconBadge}>
                  <PinIcon />
                </span>
                <div>
                  <p className="caption-4 text-muted">Office</p>
                  <address className="mt-0.5 body-5 text-foreground not-italic">{address}</address>
                  <a
                    href={directions}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group mt-2 inline-flex items-center gap-1 button-sm text-brand-primary underline-offset-4 hover:underline"
                  >
                    Get directions
                    <ArrowRight className="size-4" />
                  </a>
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="lg:col-span-7 lg:row-span-2">
          <EnquiryForm
            gccCountries={gccCountries}
            otherCountries={otherCountries}
            turnstileSiteKey={turnstileSiteKey()}
          />
        </div>

        <section
          aria-labelledby="next-heading"
          className="rounded-2xl bg-brand-background p-6 lg:col-span-5"
        >
          <h2 id="next-heading" className="title-1 text-brand-primary">
            What happens next
          </h2>
          <ol className="mt-6">
            {steps.map((step, i) => (
              <li key={step.title} className="relative flex gap-4 pb-6 last:pb-0">
                {/* Connector line between the step markers. */}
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
