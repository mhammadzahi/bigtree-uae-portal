import Image from "next/image";
import Link from "next/link";
import { isLive } from "@/config/pages";
import {
  formattedAddress,
  sectorLinks,
  serviceAreaText,
  serviceCountriesText,
  site,
  whatsappHref,
} from "@/config/site";
import { localize, localizePath, ltr, type Locale } from "@/i18n/config";
import { FaqSection } from "@/components/faq-section";
import { buttonClasses } from "@/components/button";
import { ContactLink, QuoteLink } from "@/components/cta-links";
import { ArrowRight } from "@/components/icons";
import { MaybeLink } from "@/components/maybe-link";
import { TaglineReveal } from "@/components/tagline-reveal";
import heroImage from "@/assets/catalogue/outdoor-lighting-olive-tree-planter.webp";
import fabricsImage from "@/assets/catalogue/upholstery-fabric-swatches.webp";
import rugImage from "@/assets/catalogue/rug-in-living-area-interior.webp";
import furnitureImage from "@/assets/catalogue/modular-sofa-seating.webp";
import leatherImage from "@/assets/catalogue/yellow-upholstery-leather-hide.webp";
import objectsImage from "@/assets/catalogue/sculptural-decorative-objects.webp";
import pendantImage from "@/assets/catalogue/ceramic-and-wood-pendant-light.webp";
import { homeCopy } from "./home-copy";

const { contact } = site;

const cadHref = "/resources/cad-3d-models/";

// Ranges and images come from the current BigTree catalogue (bigtree-group.com),
// in the same order as the range text in home-copy.ts.
const rangeLinks = [
  { href: "/commercial-furniture/", image: furnitureImage },
  { href: "/materials/", image: leatherImage },
  { href: "/materials/", image: fabricsImage },
  { href: "/materials/", image: objectsImage },
  { href: "/materials/", image: pendantImage },
  { href: "/materials/", image: rugImage },
];

const section = "mx-auto max-w-7xl px-4 sm:px-6 lg:px-8";

/** The homepage in either language. */
export function HomeView({ locale }: { locale: Locale }) {
  const t = homeCopy[locale];
  // Phone numbers stay left to right inside Arabic sentences.
  const number = (value: string | null) => (value && locale === "ar" ? ltr(value) : `${value}`);
  const faqItems = t.faq({
    area: serviceAreaText(locale),
    address: formattedAddress(locale),
    whatsapp: number(contact.whatsapp),
    phone: number(contact.phone),
    email: `${contact.email}`,
  });
  const ranges = t.ranges.map((range, i) => ({
    ...range,
    ...rangeLinks[i],
    href: localizePath(rangeLinks[i].href, locale),
  }));
  const cadRequestHref = whatsappHref(t.cadWhatsappMessage) ?? localizePath("/contact/", locale);
  const localCadHref = localizePath(cadHref, locale);
  return (
    <>
      {/* Hero */}
      <section className={`${section} pt-12 pb-20 lg:pt-16 lg:pb-24`}>
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="caption-1 text-brand-primary">{t.eyebrow}</p>
            <h1 className="mt-4 max-w-170 heading-3 text-brand-primary sm:heading-2 xl:heading-1">
              <span className="block">{t.headline[0]}</span>{" "}
              <span className="block">{t.headline[1]}</span>
            </h1>
            <p className="mt-6 max-w-170 body-7 text-muted">
              {t.intro(serviceCountriesText(locale))}
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
              <QuoteLink locale={locale} />
              <ContactLink locale={locale} />
            </div>
          </div>

          <figure className="lg:col-span-5">
            <Image
              src={heroImage}
              alt={t.heroAlt}
              placeholder="blur"
              preload
              fetchPriority="high"
              sizes="(min-width: 1280px) 500px, (min-width: 1024px) 40vw, 100vw"
              className="aspect-4/5 w-full rounded-2xl object-cover"
            />
            <figcaption className="mt-3 caption-5 text-muted">{t.heroCaption}</figcaption>
          </figure>
        </div>
      </section>

      {/* Project types */}
      <section aria-labelledby="sectors-heading" className={`${section} pt-16 pb-20`}>
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 id="sectors-heading" className="heading-4 text-foreground lg:heading-3">
              {t.sectorsHeading}
            </h2>
            <p className="mt-4 max-w-sm body-3 text-muted">{t.sectorsIntro}</p>
          </div>
          <ul className="divide-y divide-border border-y border-border lg:col-span-8">
            {sectorLinks
              .map((link) => localize(link, locale))
              .map((sector) => (
                <li key={sector.href}>
                  <MaybeLink
                    href={localizePath(sector.href, locale)}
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
      <section aria-label={t.taglineLabel} className={`${section} py-24`}>
        <TaglineReveal lines={t.tagline} />
      </section>

      {/* Product ranges */}
      <section aria-labelledby="ranges-heading" className={`${section} pt-16 pb-20`}>
        <h2 id="ranges-heading" className="heading-4 text-foreground lg:heading-3">
          {t.rangesHeading}
        </h2>
        <p className="mt-4 max-w-xl body-3 text-muted">{t.rangesIntro}</p>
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
              {t.processHeading}
            </h2>
          </div>
          <ol className="rounded-3xl bg-brand-background p-6 sm:p-10 lg:col-span-8">
            {t.steps.map((step, i) => (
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
              {t.resourcesHeading}
            </h2>
            <p className="mt-3 max-w-xl body-3 text-muted">{t.resourcesBody}</p>
          </div>
          {isLive(cadHref) ? (
            <Link href={localCadHref} className={`${buttonClasses("secondary")} shrink-0`}>
              {t.resourcesCta}
            </Link>
          ) : (
            <a
              href={cadRequestHref}
              target="_blank"
              rel="noopener noreferrer"
              className={`${buttonClasses("secondary")} shrink-0`}
            >
              {t.resourcesWhatsapp}
            </a>
          )}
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
