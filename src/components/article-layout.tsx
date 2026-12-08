import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { articles, insightsPath, type Article } from "@/config/insights";
import { pages } from "@/config/pages";
import { site } from "@/config/site";
import { JsonLd, articleJsonLd, type FaqItem } from "@/lib/json-ld";
import { lastModified } from "@/lib/last-modified";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { ContactLink, QuoteLink } from "@/components/cta-links";
import { FaqSection } from "@/components/faq-section";
import { ArrowRight } from "@/components/icons";
import { insightImages } from "@/components/insight-images";

/** "8 December 2026" */
export function formatDate(iso: string): string {
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Asia/Dubai",
  }).format(new Date(iso));
}

// Typography for the article body, applied to plain HTML elements.
const prose = [
  "[&_h2]:mt-14 [&_h2]:heading-5 [&_h2]:text-foreground sm:[&_h2]:heading-4",
  "[&_h3]:mt-8 [&_h3]:title-1 [&_h3]:text-foreground",
  "[&_p]:mt-4 [&_p]:body-3 [&_p]:text-muted",
  "[&_ul]:mt-4 [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-6 [&_ol]:mt-4 [&_ol]:list-decimal [&_ol]:space-y-2 [&_ol]:pl-6",
  "[&_li]:body-3 [&_li]:text-muted [&_li]:marker:text-brand-primary",
  "[&_dl]:mt-4 [&_dt]:mt-5 [&_dt]:title-2 [&_dt]:text-foreground [&_dd]:mt-1 [&_dd]:body-3 [&_dd]:text-muted",
  "[&_strong]:font-medium [&_strong]:text-foreground",
  "[&_a]:text-brand-primary [&_a]:underline [&_a]:underline-offset-4",
].join(" ");

/** Shared layout for Insights articles: header, image, body, FAQ, related reading and CTA. */
export function ArticleLayout({
  article,
  faq,
  children,
}: {
  article: Article;
  faq?: FaqItem[];
  children: ReactNode;
}) {
  const image = insightImages[article.image];
  const modified = lastModified(article.path)?.slice(0, 10);
  const updated = modified && modified > article.published ? modified : undefined;
  const related = articles.filter((other) => other.path !== article.path);

  return (
    <>
      <JsonLd
        data={articleJsonLd({
          ...article,
          modified: updated,
          image: new URL(image.src.src, site.url).toString(),
        })}
      />
      <article>
        <header className="mx-auto max-w-7xl px-4 pt-8 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { name: "Insights", path: insightsPath },
              { name: article.title, path: article.path },
            ]}
          />
          <div className="mt-8 max-w-3xl">
            <p className="caption-1 text-brand-primary">Insights</p>
            <h1 className="mt-4 heading-3 text-brand-primary sm:heading-2">{article.headline}</h1>
            <p className="mt-6 body-7 text-muted">{article.summary}</p>
            <p className="mt-6 caption-2 text-muted">
              By {site.organizationName} · Published{" "}
              <time dateTime={article.published}>{formatDate(article.published)}</time>
              {updated && (
                <>
                  {" "}
                  · Updated <time dateTime={updated}>{formatDate(updated)}</time>
                </>
              )}
            </p>
          </div>
          <figure className="mt-10">
            <Image
              src={image.src}
              alt={image.alt}
              placeholder="blur"
              preload
              sizes="(min-width: 1280px) 1216px, 100vw"
              className="aspect-21/9 w-full rounded-2xl object-cover"
            />
          </figure>
        </header>

        <div className={`mx-auto max-w-7xl px-4 pt-6 pb-16 sm:px-6 lg:px-8`}>
          <div className={`max-w-3xl ${prose}`}>{children}</div>
        </div>
      </article>

      {faq && <FaqSection heading="Questions" items={faq} />}

      {/* Related reading */}
      <section
        aria-labelledby="related-heading"
        className="mx-auto max-w-7xl px-4 pt-8 pb-16 sm:px-6 lg:px-8"
      >
        <h2 id="related-heading" className="heading-5 text-foreground">
          Related reading
        </h2>
        <ul className="mt-6 divide-y divide-border border-y border-border">
          {[
            ...related.map((other) => ({ href: other.path, label: other.headline })),
            { href: pages.commercialFurniture.path, label: "Commercial furniture ranges" },
            { href: pages.materials.path, label: "Fabrics, leathers, lighting and materials" },
          ].map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="group flex items-center justify-between gap-6 py-5 title-2 text-foreground transition-colors duration-300 ease-brand hover:text-brand-primary"
              >
                {link.label}
                <ArrowRight className="text-brand-primary" />
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section
        aria-labelledby="final-cta-heading"
        className="mx-auto max-w-7xl px-4 pt-4 pb-24 sm:px-6 lg:px-8"
      >
        <div className="rounded-3xl bg-brand-tint p-6 sm:p-10 lg:p-16">
          <h2
            id="final-cta-heading"
            className="max-w-170 heading-4 text-brand-primary sm:heading-3"
          >
            Ready to request a quotation?
          </h2>
          <p className="mt-4 max-w-xl body-3 text-foreground">
            Send your project details and BigTree&apos;s team will follow up with options and a
            quotation.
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
