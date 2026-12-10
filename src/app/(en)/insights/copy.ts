import type { Locale } from "@/i18n/config";

/** Insights hub text in English and Arabic. */
const en = {
  breadcrumb: "Insights",
  eyebrow: "Insights",
  heading: "Guides for specifying commercial interiors",
  intro: (countries: string) =>
    `Practical guides on briefing a quotation and choosing furniture, fabrics, leathers and lighting for hotel, restaurant and office projects in the ${countries}.`,
  articlesHeading: "Articles",
  readGuide: "Read the guide",
  ctaHeading: "Have a project in mind?",
  ctaBody:
    "Send your project details and BigTree's team will follow up with options and a quotation.",
};

const ar: typeof en = {
  breadcrumb: "المقالات",
  eyebrow: "المقالات",
  heading: "أدلة لإعداد مواصفات التصميم الداخلي التجاري",
  intro: (countries) =>
    `أدلة عملية حول إعداد طلب عرض السعر واختيار الأثاث والأقمشة والجلود والإضاءة لمشاريع الفنادق والمطاعم والمكاتب في ${countries}.`,
  articlesHeading: "المقالات",
  readGuide: "اقرأ الدليل",
  ctaHeading: "لديك مشروع في ذهنك؟",
  ctaBody: "أرسل تفاصيل مشروعك وسيتابع معك فريق BigTree بالخيارات وعرض سعر.",
};

export const insightsCopy: Record<Locale, typeof en> = { en, ar };
