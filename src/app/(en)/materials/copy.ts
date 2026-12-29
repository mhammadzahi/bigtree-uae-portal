import type { Locale } from "@/i18n/config";
import type { FaqItem } from "@/lib/json-ld";

/** Facts the FAQ quotes, in the page's language. */
type Facts = { area: string; catalogueUrl: string };

/**
 * Materials page text in English and Arabic. Every answer uses facts from the
 * catalogue or confirmed business details only.
 */
const en = {
  breadcrumb: "Materials",
  eyebrow: "Materials",
  headline: "Upholstery fabrics, leathers, lighting and interior materials",
  /** The intro sentence around the link to the BigTree Group website. */
  introBefore:
    "Upholstery and drapery fabrics, leathers, trimmings, wallcoverings, lighting, rugs and decorative objects from the",
  introLink: "BigTree Group",
  introAfter: (countries: string) =>
    `catalogue, for hotel, restaurant and office projects in the ${countries}.`,
  heroAlt: "Blue upholstered sofa with pink and blue cushions in a dark panelled interior",
  heroCaption: "From the BigTree fabrics collection",
  rangesHeading: "Material ranges",
  rangesIntro:
    "Each range opens in the full BigTree catalogue, where you can browse every material and note its name or colour code for your enquiry.",
  browseAll: "Browse the full catalogue",
  collectionsHeading: "Material collections on this site",
  collectionsIntro: "Key facts and sample products from collections in the BigTree catalogue.",
  specHeading: "Specifying materials",
  furnitureHeading: "Fabrics and leathers on BigTree furniture",
  furnitureBody:
    "Many seating and bedroom pieces in the furniture range are listed in several upholstery fabrics and leathers.",
  furnitureCta: "View commercial furniture",
  referencesHeading: "Quoting material references",
  referencesBody:
    "Each material in the catalogue is listed under a product name or colour code. Include these with the quantities and project location in your enquiry.",
  referencesCta: "Send project details",
  faqHeading: "Questions about interior materials",
  faq: (f: Facts): FaqItem[] => [
    {
      question: "What interior materials does BigTree supply?",
      answer:
        "Upholstery and drapery fabrics, leathers, trimmings, wallcoverings, lighting, rugs, decorative objects and hospitality accessories for hotel, restaurant and office projects.",
    },
    {
      question: "Which upholstery fabrics are available?",
      answer:
        "The fabric catalogue includes velvet, bouclé, chenille, jacquard, mélange, woven, plain, dobby and leno weaves, wool effect, knitted, stretch and microfiber fabrics, faux leather, suede and outdoor fabrics.",
    },
    {
      question: "Does BigTree supply blackout curtain fabrics?",
      answer:
        "Yes. The drapery range includes blackout and dimout fabrics, alongside voiles and nets.",
    },
    {
      question: "Which types of leather does BigTree supply?",
      answer:
        "Pure aniline, semi aniline, pigmented and printed, laminated and embossed, and velvet leathers.",
    },
    {
      question: "Does BigTree supply outdoor lighting?",
      answer:
        "Yes. The lighting catalogue includes bollard, flood, wall, in ground, step and path and rechargeable lights for outdoor areas, alongside architectural planters, many with integrated lighting.",
    },
    {
      question: "Are material prices published?",
      answer:
        "No. Pricing is confirmed per project in a quotation. Send the material references, quantities and project location to receive one.",
    },
    {
      question: "Where can I see every material?",
      answer: `The full BigTree catalogue is on the BigTree Group website at ${f.catalogueUrl}. Each material is listed under a product name or colour code: include these in your enquiry.`,
    },
    {
      question: "Which countries does BigTree supply materials to?",
      answer: `BigTree serves projects across the GCC, including the ${f.area}.`,
    },
  ],
  finalHeading: "Specifying materials for a hotel, restaurant or office?",
  finalBody:
    "Send the material references, quantities and project location, and BigTree's team will follow up with options and a quotation.",
  furnitureLink: "Commercial furniture",
};

const ar: typeof en = {
  breadcrumb: "الخامات",
  eyebrow: "الخامات",
  headline: "أقمشة التنجيد والجلود والإضاءة وخامات التصميم الداخلي",
  introBefore:
    "أقمشة التنجيد والستائر والجلود وإكسسوارات التنجيد وأغطية الجدران والإضاءة والسجاد وقطع الديكور من كتالوج",
  introLink: "BigTree Group",
  introAfter: (countries) => `لمشاريع الفنادق والمطاعم والمكاتب في ${countries}.`,
  heroAlt: "كنبة منجدة زرقاء بوسائد وردية وزرقاء في مساحة داخلية بألواح خشبية داكنة",
  heroCaption: "من مجموعة الأقمشة لدى BigTree",
  rangesHeading: "تشكيلات الخامات",
  rangesIntro:
    "تفتح كل تشكيلة في كتالوج BigTree الكامل، حيث يمكنك تصفّح جميع الخامات وتدوين اسم كل خامة أو رمز لونها لطلبك.",
  browseAll: "تصفّح الكتالوج الكامل",
  collectionsHeading: "مجموعات الخامات على هذا الموقع",
  collectionsIntro: "معلومات أساسية ونماذج منتجات من مجموعات كتالوج BigTree.",
  specHeading: "تحديد مواصفات الخامات",
  furnitureHeading: "الأقمشة والجلود على أثاث BigTree",
  furnitureBody: "تتوفر كثير من قطع الجلوس وغرف النوم في تشكيلة الأثاث بعدة أقمشة تنجيد وجلود.",
  furnitureCta: "اطّلع على الأثاث التجاري",
  referencesHeading: "ذكر مراجع الخامات",
  referencesBody:
    "تُدرج كل خامة في الكتالوج باسم منتج أو رمز لون. أرفقها مع الكميات وموقع المشروع في طلبك.",
  referencesCta: "أرسل تفاصيل المشروع",
  faqHeading: "أسئلة حول خامات التصميم الداخلي",
  faq: (f) => [
    {
      question: "ما خامات التصميم الداخلي التي توفرها BigTree؟",
      answer:
        "أقمشة التنجيد والستائر والجلود وإكسسوارات التنجيد وأغطية الجدران والإضاءة والسجاد وقطع الديكور وإكسسوارات الضيافة لمشاريع الفنادق والمطاعم والمكاتب.",
    },
    {
      question: "ما أقمشة التنجيد المتوفرة؟",
      answer:
        "يشمل كتالوج الأقمشة المخمل والبوكليه والشنيل والجاكار والميلانج والمنسوجات والأقمشة السادة ونسيج الدوبي والليينو، والأقمشة بمظهر الصوف والمحبوكة والمطاطية والمايكروفايبر، والجلد الصناعي والشامواه والأقمشة الخارجية.",
    },
    {
      question: "هل توفر BigTree أقمشة ستائر معتمة؟",
      answer: "نعم. تشمل تشكيلة الستائر أقمشة معتمة كلياً وجزئياً، إلى جانب أقمشة الفوال والشبك.",
    },
    {
      question: "ما أنواع الجلود التي توفرها BigTree؟",
      answer:
        "جلود أنيلين خالص وشبه أنيلين، وجلود مصبوغة ومطبوعة، وجلود مصفحة ومنقوشة، وجلود مخملية.",
    },
    {
      question: "هل توفر BigTree إضاءة خارجية؟",
      answer:
        "نعم. يشمل كتالوج الإضاءة أعمدة إنارة وكشافات وإضاءة جدارية ومدفونة في الأرض وإضاءة للدرج والممرات وإضاءة قابلة لإعادة الشحن للمساحات الخارجية، إلى جانب أحواض نباتات معمارية، كثير منها بإضاءة مدمجة.",
    },
    {
      question: "هل أسعار الخامات منشورة؟",
      answer:
        "لا. تُؤكَّد الأسعار لكل مشروع في عرض سعر. أرسل مراجع الخامات والكميات وموقع المشروع لتحصل على عرض.",
    },
    {
      question: "أين يمكنني الاطلاع على جميع الخامات؟",
      answer: `يتوفر كتالوج BigTree الكامل على موقع BigTree Group على ${f.catalogueUrl}. تُدرج كل خامة باسم منتج أو رمز لون: أرفقهما في طلبك.`,
    },
    {
      question: "ما الدول التي تورّد إليها BigTree الخامات؟",
      answer: `تخدم BigTree المشاريع في دول مجلس التعاون الخليجي، ومنها ${f.area}.`,
    },
  ],
  finalHeading: "تحدد خامات لفندق أو مطعم أو مكتب؟",
  finalBody:
    "أرسل مراجع الخامات والكميات وموقع المشروع، وسيتابع معك فريق BigTree بالخيارات وعرض سعر.",
  furnitureLink: "الأثاث التجاري",
};

export const materialsCopy: Record<Locale, typeof en> = { en, ar };
