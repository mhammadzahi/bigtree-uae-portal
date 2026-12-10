import type { Locale } from "@/i18n/config";

/** Contact page text in English and Arabic. */
const en = {
  breadcrumb: "Contact",
  headline: "Contact BigTree",
  intro:
    "Furniture, fabrics, leathers and lighting for hotel, restaurant and office projects in the UAE and across the GCC.",
  fastest: "Fastest way to a quotation",
  quote: "Request a quote on WhatsApp",
  callUs: "Call us",
  emailUs: "Email us",
  office: "Office",
  directions: "Get directions",
  nextHeading: "What happens next",
  steps: [
    {
      title: "We review your brief",
      body: "Our team checks your requirements and confirms the specifications.",
    },
    {
      title: "We match products",
      body: "We identify suitable products and materials for your project.",
    },
    {
      title: "You receive a quotation",
      body: "We follow up with options and a project quotation.",
    },
  ],
};

const ar: typeof en = {
  breadcrumb: "اتصل بنا",
  headline: "تواصل مع BigTree",
  intro:
    "أثاث وأقمشة وجلود وإضاءة لمشاريع الفنادق والمطاعم والمكاتب في الإمارات ودول مجلس التعاون الخليجي.",
  fastest: "أسرع طريقة للحصول على عرض سعر",
  quote: "اطلب عرض سعر عبر واتساب",
  callUs: "اتصل بنا",
  emailUs: "راسلنا",
  office: "المكتب",
  directions: "احصل على الاتجاهات",
  nextHeading: "ماذا يحدث بعد ذلك",
  steps: [
    {
      title: "نراجع متطلباتك",
      body: "يتحقق فريقنا من متطلباتك ويؤكد المواصفات.",
    },
    {
      title: "نختار المنتجات المناسبة",
      body: "نحدد المنتجات والخامات المناسبة لمشروعك.",
    },
    {
      title: "تستلم عرض السعر",
      body: "نتابع معك بالخيارات وعرض سعر للمشروع.",
    },
  ],
};

export const contactCopy: Record<Locale, typeof en> = { en, ar };
