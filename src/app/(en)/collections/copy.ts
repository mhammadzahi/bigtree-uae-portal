import type { Locale } from "@/i18n/config";

/** Collections hub text in English and Arabic. The collections come from src/config/collections/. */
const en = {
  breadcrumb: "Collections",
  eyebrow: "Collections",
  headline: "Collections from the BigTree catalogue",
  intro: (countries: string) =>
    `Each collection page sets out the key facts and a sample of products from a collection in the BigTree catalogue, with a link to every product. BigTree serves projects in the ${countries}.`,
  listHeading: "Collections",
  catalogueHeading: "The full catalogue",
  catalogueBody:
    "Every collection and product is listed in the BigTree catalogue on bigtree-group.com.",
  catalogueCta: "Browse the full catalogue",
  finalHeading: "Planning a project?",
  finalBody:
    "Send the product names, quantities and project location, and BigTree's team will follow up with options and a quotation.",
};

const ar: typeof en = {
  breadcrumb: "المجموعات",
  eyebrow: "المجموعات",
  headline: "مجموعات من كتالوج BigTree",
  intro: (countries) =>
    `تعرض صفحة كل مجموعة أبرز المعلومات ونماذج من منتجات إحدى مجموعات كتالوج BigTree، مع رابط إلى جميع المنتجات. تخدم BigTree المشاريع في ${countries}.`,
  listHeading: "المجموعات",
  catalogueHeading: "الكتالوج الكامل",
  catalogueBody: "تجد جميع المجموعات والمنتجات في كتالوج BigTree على bigtree-group.com.",
  catalogueCta: "تصفّح الكتالوج الكامل",
  finalHeading: "تخطط لمشروع؟",
  finalBody:
    "أرسل أسماء المنتجات والكميات وموقع المشروع، وسيتابع معك فريق BigTree بالخيارات وعرض سعر.",
};

export const collectionsCopy: Record<Locale, typeof en> = { en, ar };
