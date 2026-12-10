import Link from "next/link";
import { localizePath, type Locale } from "@/i18n/config";
import { ui } from "@/i18n/ui";
import { absoluteUrl } from "@/lib/seo";
import { JsonLd } from "@/lib/json-ld";

/** `path` is the English path; the trail links to the page's language. */
type Crumb = { name: string; path: string };

/** Visible breadcrumb trail plus matching BreadcrumbList structured data. Home is added automatically. */
export function Breadcrumbs({ items, locale = "en" }: { items: Crumb[]; locale?: Locale }) {
  const t = ui[locale];
  const trail = [{ name: t.home, path: "/" }, ...items].map((crumb) => ({
    ...crumb,
    path: localizePath(crumb.path, locale),
  }));
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: trail.map((crumb, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: crumb.name,
            item: absoluteUrl(crumb.path),
          })),
        }}
      />
      <nav aria-label={t.breadcrumb}>
        <ol className="flex flex-wrap items-center gap-2 caption-2 text-muted">
          {trail.map((crumb, i) => {
            const last = i === trail.length - 1;
            return (
              <li key={crumb.path} className="flex items-center gap-2">
                {last ? (
                  <span aria-current="page" className="text-foreground">
                    {crumb.name}
                  </span>
                ) : (
                  <>
                    <Link href={crumb.path} className="hover:text-brand-primary hover:underline">
                      {crumb.name}
                    </Link>
                    <span aria-hidden="true">/</span>
                  </>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
    </>
  );
}
