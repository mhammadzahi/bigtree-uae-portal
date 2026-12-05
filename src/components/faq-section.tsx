import { JsonLd, faqPageJsonLd, type FaqItem } from "@/lib/json-ld";

/**
 * Visible FAQ plus matching FAQPage JSON-LD, rendered from the same items so
 * the structured data always reflects what users can read on the page.
 */
export function FaqSection({ heading, items }: { heading: string; items: FaqItem[] }) {
  return (
    <section
      aria-labelledby="faq-heading"
      className="mx-auto max-w-7xl px-4 pt-16 pb-20 sm:px-6 lg:px-8"
    >
      <JsonLd data={faqPageJsonLd(items)} />
      <div className="grid gap-8 lg:grid-cols-12">
        <h2 id="faq-heading" className="heading-4 text-foreground lg:col-span-4 lg:heading-3">
          {heading}
        </h2>
        <dl className="divide-y divide-border border-y border-border lg:col-span-8">
          {items.map((item) => (
            <div key={item.question} className="grid gap-2 py-6 md:grid-cols-2 md:gap-8">
              <dt className="title-2 text-foreground">{item.question}</dt>
              <dd className="body-3 text-muted">{item.answer}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
