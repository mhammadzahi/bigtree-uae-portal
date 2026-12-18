import type { Locale } from "@/i18n/config";

/** "8 December 2026", or "8 ديسمبر 2026" in Arabic (Western digits). */
export function formatDate(iso: string, locale: Locale = "en"): string {
  return new Intl.DateTimeFormat(locale === "ar" ? "ar-AE-u-nu-latn" : "en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Asia/Dubai",
  }).format(new Date(iso));
}

/** The layout's fixed text in each language. */
export const articleCopy = {
  en: {
    insights: "Insights",
    byline: "By",
    published: "Published",
    updated: "Updated",
    questions: "Questions",
    related: "Related reading",
    furniture: "Commercial furniture ranges",
    materials: "Fabrics, leathers, lighting and materials",
    ctaHeading: "Ready to request a quotation?",
    ctaBody:
      "Send your project details and BigTree's team will follow up with options and a quotation.",
  },
  ar: {
    insights: "المقالات",
    byline: "بقلم",
    published: "نُشر في",
    updated: "آخر تحديث",
    questions: "أسئلة شائعة",
    related: "قراءات ذات صلة",
    furniture: "تشكيلات الأثاث التجاري",
    materials: "الأقمشة والجلود والإضاءة والخامات",
    ctaHeading: "هل أنت مستعد لطلب عرض سعر؟",
    ctaBody: "أرسل تفاصيل مشروعك وسيتابع معك فريق BigTree بالخيارات وعرض سعر.",
  },
} satisfies Record<Locale, Record<string, string>>;
