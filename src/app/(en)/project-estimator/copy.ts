import type { Locale } from "@/i18n/config";

/** Estimator page text in English and Arabic. */
const en = {
  breadcrumb: "Project estimator",
  headline: "Project estimator",
  intro:
    "Plan the furniture budget for a café, restaurant, hotel or office project in the UAE and across the GCC. Answer three questions to request your estimate.",
  stepsHeading: "How it works",
  steps: [
    {
      title: "Describe your project",
      body: "Choose the industry, the number of seats or rooms and the style.",
    },
    { title: "Tell us where to reply", body: "Your company name, work email and WhatsApp number." },
    {
      title: "Receive your estimate",
      body: "BigTree's team follows up with your estimate and the product spec package.",
    },
  ],
};

const ar: typeof en = {
  breadcrumb: "تقدير ميزانية المشروع",
  headline: "تقدير ميزانية المشروع",
  intro:
    "خطّط ميزانية الأثاث لمشروع مقهى أو مطعم أو فندق أو مكتب في الإمارات ودول مجلس التعاون الخليجي. أجب عن ثلاثة أسئلة لطلب التقدير.",
  stepsHeading: "كيف تعمل الخدمة",
  steps: [
    {
      title: "صف مشروعك",
      body: "اختر القطاع وعدد المقاعد أو الغرف والطراز.",
    },
    { title: "أخبرنا أين نرد عليك", body: "اسم شركتك وبريد العمل الإلكتروني ورقم واتساب." },
    {
      title: "استلم التقدير",
      body: "يتابع معك فريق BigTree بالتقدير وحزمة مواصفات المنتجات.",
    },
  ],
};

export const estimatorCopy: Record<Locale, typeof en> = { en, ar };
