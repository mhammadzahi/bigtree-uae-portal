import Image from "next/image";
import Link from "next/link";
import { articles } from "@/config/insights";
import { pages } from "@/config/pages";
import { serviceCountriesText } from "@/config/site";
import { JsonLd, collectionPageJsonLd } from "@/lib/json-ld";
import { localize, localizePath, type Locale } from "@/i18n/config";
import { absoluteUrl } from "@/lib/seo";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { ContactLink, QuoteLink } from "@/components/cta-links";
import { formatDate } from "@/components/article-copy";
import { ArrowRight } from "@/components/icons";
import { insightImages } from "@/components/insight-images";
import { insightsCopy } from "./copy";

const section = "mx-auto max-w-7xl px-4 sm:px-6 lg:px-8";

/** The Insights hub in either language. */
export function InsightsView({ locale }: { locale: Locale }) {
  const t = insightsCopy[locale];
  const page = pages.insights;
  const list = articles.map((article) => localize(article, locale));
  return (
    <>
      <JsonLd
        data={collectionPageJsonLd({
          path: page.path,
          title: locale === "ar" ? page.ar.title : page.title,
          description: locale === "ar" ? page.ar.description : page.description,
          locale,
          items: list.map((article) => ({
            name: article.headline,
            description: article.summary,
            url: absoluteUrl(localizePath(article.path, locale)),
          })),
        })}
      />

      <section className={`${section} pt-8 pb-12`}>
        <Breadcrumbs locale={locale} items={[{ name: t.breadcrumb, path: page.path }]} />
        <div className="mt-8 max-w-3xl">
          <p className="caption-1 text-brand-primary">{t.eyebrow}</p>
          <h1 className="mt-4 heading-3 text-brand-primary sm:heading-2">{t.heading}</h1>
          <p className="mt-6 body-7 text-muted">{t.intro(serviceCountriesText(locale))}</p>
        </div>
      </section>

      <section aria-labelledby="articles-heading" className={`${section} pt-8 pb-20`}>
        <h2 id="articles-heading" className="sr-only">
          {t.articlesHeading}
        </h2>
        <ul className="grid gap-x-6 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
          {list.map((article, i) => {
            const image = localize(insightImages[article.image], locale);
            return (
              <li key={article.path}>
                <Link href={localizePath(article.path, locale)} className="group block rounded-2xl">
                  <span className="block overflow-hidden rounded-2xl border border-border bg-surface">
                    <Image
                      src={image.src}
                      alt={image.alt}
                      placeholder="blur"
                      preload={i === 0}
                      fetchPriority={i === 0 ? "high" : undefined}
                      sizes="(min-width: 1024px) 400px, (min-width: 768px) 50vw, 100vw"
                      className="aspect-3/2 w-full object-cover transition-transform duration-500 ease-brand group-hover:scale-102 motion-reduce:group-hover:scale-100"
                    />
                  </span>
                  <span className="mt-4 block caption-2 text-muted">
                    <time dateTime={article.published}>
                      {formatDate(article.published, locale)}
                    </time>
                  </span>
                  <span className="mt-2 block title-1 text-foreground transition-colors duration-300 ease-brand group-hover:text-brand-primary">
                    {article.headline}
                  </span>
                  <span className="mt-2 block body-6 text-muted">{article.summary}</span>
                  <span className="mt-4 inline-flex items-center gap-2 button-md text-brand-primary">
                    {t.readGuide}
                    <ArrowRight />
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </section>

      <section aria-labelledby="final-cta-heading" className={`${section} pt-4 pb-24`}>
        <div className="rounded-3xl bg-brand-tint p-6 sm:p-10 lg:p-16">
          <h2
            id="final-cta-heading"
            className="max-w-170 heading-4 text-brand-primary sm:heading-3"
          >
            {t.ctaHeading}
          </h2>
          <p className="mt-4 max-w-xl body-3 text-foreground">{t.ctaBody}</p>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
            <QuoteLink locale={locale} />
            <ContactLink locale={locale} />
          </div>
        </div>
      </section>
    </>
  );
}
