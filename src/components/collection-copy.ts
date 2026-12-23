import type { Locale } from "@/i18n/config";

/** Fixed text of the collection pages. Collection content comes from src/config/collections/. */
const en = {
  collections: "Collections",
  eyebrow: "Collection",
  serves: (countries: string) => `BigTree serves projects in the ${countries}.`,
  heroCaption: "From the BigTree catalogue",
  factsHeading: "At a glance",
  typesHeading: (name: string) => `Product types in the ${name}`,
  samplesHeading: "Sample products",
  samplesIntro: (name: string) =>
    `A sample from the ${name}. Each product opens in the BigTree catalogue with its sizes and finishes; note the product names for your enquiry.`,
  viewAll: (name: string) => `View all ${name} products`,
  moreHeading: "In the catalogue",
  relatedHeading: "Related",
  allCollections: "All collections",
  cad: "CAD and 3D files",
  faqHeading: (name: string) => `Questions about the ${name}`,
  finalHeading: (name: string) => `Specifying the ${name} for a project?`,
  finalBody:
    "Send the product names, quantities and project location, and BigTree's team will follow up with options and a quotation.",
  estimate: "Estimate your budget",
};

const ar: typeof en = {
  collections: "المجموعات",
  eyebrow: "مجموعة",
  serves: (countries) => `تخدم BigTree المشاريع في ${countries}.`,
  heroCaption: "من كتالوج BigTree",
  factsHeading: "لمحة سريعة",
  typesHeading: (name) => `أنواع المنتجات في ${name}`,
  samplesHeading: "نماذج من المنتجات",
  samplesIntro: (name) =>
    `نماذج مختارة من ${name}. يفتح كل منتج في كتالوج BigTree بمقاساته وتشطيباته، فدوّن أسماء المنتجات لإرفاقها بطلبك.`,
  viewAll: (name) => `عرض جميع منتجات ${name}`,
  moreHeading: "في الكتالوج",
  relatedHeading: "صفحات ذات صلة",
  allCollections: "جميع المجموعات",
  cad: "ملفات CAD و3D",
  faqHeading: (name) => `أسئلة حول ${name}`,
  finalHeading: (name) => `تخطط لاستخدام ${name} في مشروعك؟`,
  finalBody:
    "أرسل أسماء المنتجات والكميات وموقع المشروع، وسيتابع معك فريق BigTree بالخيارات وعرض سعر.",
  estimate: "قدّر ميزانيتك",
};

export const collectionPageCopy: Record<Locale, typeof en> = { en, ar };
