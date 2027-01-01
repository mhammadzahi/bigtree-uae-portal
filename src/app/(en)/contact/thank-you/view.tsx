import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { site } from "@/config/site";
import { localizePath, type Locale } from "@/i18n/config";
import { buttonClasses, textLinkClasses } from "@/components/button";
import { LeadEvent } from "@/components/lead-event";
import { REFERENCE_PATTERN } from "@/lib/enquiry/reference-pattern";

/** Thank-you page text in English and Arabic. */
const en = {
  title: "Enquiry received",
  headline: "Thank you. We have your project details.",
  body: "BigTree's team will review your project and follow up by email or phone. Quote your reference if you contact us about this enquiry.",
  yourReference: "Your reference",
  addSomething: "Need to add something? Message us on WhatsApp at",
  orEmail: "or email",
  home: "Back to the homepage",
  another: "Send another enquiry",
};

const ar: typeof en = {
  title: "تم استلام الطلب",
  headline: "شكراً لك. وصلتنا تفاصيل مشروعك.",
  body: "سيراجع فريق BigTree مشروعك ويتابع معك عبر البريد الإلكتروني أو الهاتف. اذكر رقمك المرجعي إذا تواصلت معنا بخصوص هذا الطلب.",
  yourReference: "رقمك المرجعي",
  addSomething: "تريد إضافة شيء؟ راسلنا عبر واتساب على",
  orEmail: "أو عبر البريد الإلكتروني",
  home: "العودة إلى الصفحة الرئيسية",
  another: "أرسل طلباً آخر",
};

const text: Record<Locale, typeof en> = { en, ar };

type SearchParams = Promise<Record<string, string | string[] | undefined>>;

/** Not indexed: the page only confirms a submission. */
export function thankYouMetadata(locale: Locale): Metadata {
  return { title: text[locale].title, robots: { index: false, follow: false } };
}

async function Reference({
  searchParams,
  label,
  locale,
}: {
  searchParams: SearchParams;
  label: string;
  locale: Locale;
}) {
  const { ref } = await searchParams;
  // Only show values in the expected format, so a crafted URL can't display arbitrary text.
  // The same check gates the lead event: a direct visit (no ref) never counts.
  if (typeof ref !== "string" || !REFERENCE_PATTERN.test(ref)) return null;
  return (
    <div className="mt-8 inline-block rounded-2xl bg-brand-background px-6 py-4">
      <LeadEvent formName="contact" locale={locale} reference={ref} />
      <p className="caption-1 text-muted">{label}</p>
      <p className="mt-1 heading-5 text-brand-primary tabular-nums">{ref}</p>
    </div>
  );
}

/** The enquiry confirmation page in either language. */
export function ThankYouView({
  locale,
  searchParams,
}: {
  locale: Locale;
  searchParams: SearchParams;
}) {
  const t = text[locale];
  const rtl = locale === "ar";
  return (
    <section className="mx-auto max-w-7xl px-4 pt-16 pb-24 sm:px-6 lg:px-8">
      <p className="caption-1 text-brand-primary">{t.title}</p>
      <h1 className="mt-4 max-w-170 heading-3 text-brand-primary sm:heading-2">{t.headline}</h1>
      <p className="mt-6 max-w-xl body-7 text-muted">{t.body}</p>

      <Suspense fallback={<div className="mt-8 h-20 w-64 rounded-2xl bg-brand-background" />}>
        <Reference searchParams={searchParams} label={t.yourReference} locale={locale} />
      </Suspense>

      <p className="mt-8 body-3 text-muted">
        {t.addSomething}{" "}
        {rtl ? <bdi dir="ltr">{site.contact.whatsapp}</bdi> : site.contact.whatsapp} {t.orEmail}{" "}
        <a
          href={`mailto:${site.contact.email}`}
          dir={rtl ? "ltr" : undefined}
          className="text-brand-primary underline"
        >
          {site.contact.email}
        </a>
        .
      </p>

      <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4">
        <Link href={localizePath("/", locale)} className={buttonClasses("primary")}>
          {t.home}
        </Link>
        <Link href={localizePath("/contact/", locale)} className={textLinkClasses}>
          {t.another}
        </Link>
      </div>
    </section>
  );
}
