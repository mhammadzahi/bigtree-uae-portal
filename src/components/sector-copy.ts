import type { Sector } from "@/config/sectors";
import type { Locale } from "@/i18n/config";

/** Fixed text of the sector pages. Sector content comes from src/config/sectors.ts. */
const en = {
  commercialFurniture: "Commercial furniture",
  serves: (countries: string) => `BigTree serves projects in the ${countries}.`,
  heroCaption: "From the BigTree catalogue",
  rangesHeading: (label: string) => `${label} ranges`,
  rangesIntro:
    "Each range opens in the full BigTree catalogue, where you can browse every product and note references for your enquiry.",
  browseAll: "Browse all furniture",
  moreHeading: "Also in the catalogue",
  relatedHeading: "Related",
  materials: "Fabrics, leathers, lighting and materials",
  cad: "CAD and 3D files",
  faqHeading: (label: string) => `Questions about ${label.toLowerCase()}`,
  finalHeading: (key: Sector["key"]) => `Planning a ${key} project?`,
  finalBody:
    "Send the products, quantities and project location, and BigTree's team will follow up with options and a quotation.",
  estimate: "Estimate your budget",
};

const projectNames: Record<Sector["key"], string> = {
  hotel: "فندق",
  restaurant: "مطعم",
  office: "مكتب",
};

const ar: typeof en = {
  commercialFurniture: "الأثاث التجاري",
  serves: (countries) => `تخدم BigTree المشاريع في ${countries}.`,
  heroCaption: "من كتالوج BigTree",
  rangesHeading: (label) => `تشكيلات ${label}`,
  rangesIntro:
    "تفتح كل تشكيلة في كتالوج BigTree الكامل، حيث يمكنك تصفّح جميع المنتجات وتدوين مراجعها لطلبك.",
  browseAll: "تصفّح جميع الأثاث",
  moreHeading: "المزيد في الكتالوج",
  relatedHeading: "صفحات ذات صلة",
  materials: "الأقمشة والجلود والإضاءة والخامات",
  cad: "ملفات CAD و3D",
  faqHeading: (label) => `أسئلة حول ${label}`,
  finalHeading: (key) => `تخطط لمشروع ${projectNames[key]}؟`,
  finalBody: "أرسل المنتجات والكميات وموقع المشروع، وسيتابع معك فريق BigTree بالخيارات وعرض سعر.",
  estimate: "قدّر ميزانيتك",
};

export const sectorPageCopy: Record<Locale, typeof en> = { en, ar };
