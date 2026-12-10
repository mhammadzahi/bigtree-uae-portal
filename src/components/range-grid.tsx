import Image, { type StaticImageData } from "next/image";
import type { CatalogueRange } from "@/config/catalogue";
import { localize, type Locale } from "@/i18n/config";
import { ui } from "@/i18n/ui";
import { ArrowUpRight } from "@/components/icons";

/**
 * A hub page's ranges, each opening its category in the BigTree catalogue on
 * bigtree-group.com. Links keep the referrer so the catalogue's analytics can
 * credit bigtree.ae.
 */
export function RangeSection({
  heading,
  intro,
  allHref,
  allLabel,
  ranges,
  images,
  locale = "en",
}: {
  heading: string;
  intro: string;
  allHref: string;
  allLabel: string;
  ranges: CatalogueRange[];
  /** One image per range, keyed by the range's key. */
  images: Record<string, StaticImageData>;
  locale?: Locale;
}) {
  return (
    <section
      aria-labelledby="ranges-heading"
      className="mx-auto max-w-7xl px-4 pt-16 pb-20 sm:px-6 lg:px-8"
    >
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <h2 id="ranges-heading" className="heading-4 text-foreground lg:heading-3">
            {heading}
          </h2>
          <p className="mt-4 max-w-xl body-3 text-muted">{intro}</p>
        </div>
        <a
          href={allHref}
          target="_blank"
          rel="noopener"
          className="group inline-flex items-center gap-1.5 button-md text-brand-primary underline-offset-4 hover:underline"
        >
          {allLabel}
          <ArrowUpRight />
        </a>
      </div>

      <ul className="mt-12 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 sm:gap-y-12 lg:grid-cols-3">
        {ranges
          .map((entry) => localize(entry, locale))
          .map((range) => (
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
                    src={images[range.key]}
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
                <span className="sr-only">{ui[locale].opensCatalogue}</span>
              </a>
            </li>
          ))}
      </ul>
    </section>
  );
}
