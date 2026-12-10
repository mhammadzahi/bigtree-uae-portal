import Link from "next/link";
import { isLive } from "@/config/pages";
import {
  formattedAddress,
  mainNavigation,
  sectorLinks,
  serviceCountriesText,
  site,
  whatsappHref,
} from "@/config/site";
import { localize, localizePath, type Locale } from "@/i18n/config";
import { ui } from "@/i18n/ui";
import { QuoteLink } from "@/components/cta-links";
import { Placeholder } from "@/components/placeholder";
import { SocialIcon } from "@/components/icons";

const footerLink =
  "body-6 text-on-brand-muted underline-offset-4 transition-colors duration-300 ease-brand hover:text-on-brand hover:underline";

/** A footer link, or disabled text while the page is not published yet. */
function FooterLink({ href, label }: { href: string; label: string }) {
  if (!isLive(href)) {
    return (
      <span aria-disabled="true" className="cursor-not-allowed body-6 text-on-brand-muted/50">
        {label}
      </span>
    );
  }
  return (
    <Link href={href} className={footerLink}>
      {label}
    </Link>
  );
}

function ContactLine({
  label,
  value,
  href,
  pending,
  ltr = false,
}: {
  label: string;
  value: string | null;
  href?: string;
  /** Placeholder text while the value is unconfirmed. */
  pending: string;
  /** Phone numbers and emails read left to right, also on Arabic pages. */
  ltr?: boolean;
}) {
  return (
    <div>
      <dt className="caption-4 text-on-brand-muted">{label}</dt>
      <dd className="mt-1 body-5 text-on-brand">
        {value === null ? (
          <Placeholder label={pending} />
        ) : href ? (
          <a
            href={href}
            dir={ltr ? "ltr" : undefined}
            className="underline-offset-4 hover:underline"
          >
            {value}
          </a>
        ) : (
          value
        )}
      </dd>
    </div>
  );
}

export function SiteFooter({ locale }: { locale: Locale }) {
  const { contact } = site;
  const t = ui[locale];
  const link = (item: { label: string; href: string; ar: { label: string } }) => ({
    label: localize(item, locale).label,
    href: localizePath(item.href, locale),
  });
  return (
    <footer data-surface="brand" className="bg-brand-primary text-on-brand">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 pt-16 pb-20 sm:px-6 lg:grid-cols-12 lg:px-8">
        <div className="lg:col-span-5">
          <p className="heading-6">{site.organizationName}</p>
          <p className="mt-3 max-w-sm body-6 text-on-brand-muted">
            {locale === "ar" ? site.descriptionAr : site.description}
          </p>
          <p className="mt-3 max-w-sm body-5 text-on-brand">
            {t.serving(serviceCountriesText(locale))}
          </p>
          <QuoteLink variant="onBrand" className="mt-8" locale={locale} />
          <ul aria-label={t.socialList} className="mt-8 flex gap-3">
            {site.social.map((profile) => (
              <li key={profile.network}>
                <a
                  href={profile.href}
                  target="_blank"
                  rel="noopener"
                  aria-label={t.socialLink(site.organizationName, profile.label)}
                  className="flex size-10 items-center justify-center rounded-full border border-on-brand/30 text-on-brand transition-[background-color,color,border-color,translate] duration-300 ease-brand hover:-translate-y-0.5 hover:border-on-brand hover:bg-on-brand hover:text-brand-primary"
                >
                  {/* Medium's logo is wide, so it gets more width to match the others visually. */}
                  <SocialIcon
                    network={profile.network}
                    className={profile.network === "medium" ? "size-5" : "size-4"}
                  />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <nav aria-label={t.footerNav} className="grid grid-cols-2 gap-8 lg:col-span-4">
          <div>
            <p className="title-4">{t.projectTypes}</p>
            <ul className="mt-4 space-y-3">
              {sectorLinks.map((item) => (
                <li key={item.href}>
                  <FooterLink {...link(item)} />
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="title-4">{t.explore}</p>
            <ul className="mt-4 space-y-3">
              {mainNavigation.map((item) => (
                <li key={item.href}>
                  <FooterLink {...link(item)} />
                </li>
              ))}
            </ul>
          </div>
        </nav>

        <div className="lg:col-span-3">
          <p className="title-4">{t.contact}</p>
          <dl className="mt-4 space-y-4">
            <ContactLine
              label={t.phone}
              value={contact.phone}
              href={contact.phone ? `tel:${contact.phone.replace(/\s/g, "")}` : undefined}
              pending={t.toBeConfirmed}
              ltr
            />
            <ContactLine
              label={t.email}
              value={contact.email}
              href={contact.email ? `mailto:${contact.email}` : undefined}
              pending={t.toBeConfirmed}
              ltr
            />
            <ContactLine
              label={t.whatsapp}
              value={contact.whatsapp}
              href={whatsappHref() ?? undefined}
              pending={t.toBeConfirmed}
              ltr
            />
            <ContactLine
              label={t.address}
              value={formattedAddress(locale)}
              pending={t.toBeConfirmed}
            />
          </dl>
        </div>
      </div>

      <div className="border-t border-on-brand/20">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-x-6 gap-y-3 px-4 py-6 sm:px-6 lg:px-8">
          <p className="caption-5 text-on-brand-muted">© {site.organizationName}</p>
          <a href={site.groupWebsite} className={`${footerLink} caption-5`}>
            bigtree-group.com
          </a>
          <a href={site.privacyPolicyUrl} className={`${footerLink} caption-5`}>
            {t.privacyPolicy}
          </a>
          <a href={site.termsUrl} className={`${footerLink} caption-5`}>
            {t.termsOfUse}
          </a>
        </div>
      </div>
    </footer>
  );
}
