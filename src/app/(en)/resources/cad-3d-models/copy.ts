import type { Locale } from "@/i18n/config";
import type { FaqItem } from "@/lib/json-ld";

/** Confirmed facts the FAQ quotes, in the page's language. */
type Facts = { formats: string; catalogue: string; whatsapp: string };

/** CAD and 3D page text in English and Arabic. Every answer uses confirmed facts only. */
const en = {
  breadcrumb: "CAD and 3D files",
  eyebrow: "CAD and 3D resources",
  headline: "CAD and 3D files for BigTree products",
  introBefore:
    "Request DWG drawings, SketchUp models, Revit families and PDF specification sheets for products in the ",
  introLink: "BigTree catalogue",
  introAfter: ". Our sales team emails you the files available for each product.",
  formatsHeading: "File formats",
  stepsHeading: "How it works",
  steps: [
    {
      title: "Find the products",
      body: "Browse the BigTree catalogue and note the product names or page links.",
    },
    {
      title: "Send your request",
      body: "Choose the file formats you need and list the products.",
    },
    {
      title: "Receive the files by email",
      body: "Our sales team emails you the files available for each product.",
    },
  ],
  browseHeading: "Not sure which products yet?",
  browseBody:
    "Start from the furniture and material ranges, then come back with the product names.",
  browseFurniture: "Commercial furniture",
  browseMaterials: "Fabrics, leathers and lighting",
  browseGuide: "How to brief a quotation",
  faqHeading: "Questions about CAD and 3D files",
  faq: (f: Facts): FaqItem[] => [
    {
      question: "Which CAD and 3D file formats can I request?",
      answer: `${f.formats}: 2D drawings for AutoCAD, 3D models for SketchUp, Revit families and PDF specification sheets. Our sales team sends the files available for each product you list.`,
    },
    {
      question: "How do I receive the files?",
      answer:
        "Our sales team sends them by email to the address in your request. Every request receives a reference number.",
    },
    {
      question: "How do I find the product names?",
      answer: `Browse the BigTree catalogue at ${f.catalogue}/ and copy each product's name or page link into your request.`,
    },
    {
      question: "Can I request files for several products at once?",
      answer:
        "Yes. List every product in one request, one per line, and choose the formats you need.",
    },
    {
      question: "Can I also request a quotation?",
      answer: `Yes. Send your project details on WhatsApp at ${f.whatsapp} or through the contact form at bigtree.ae/contact.`,
    },
  ],
  finalHeading: "Need a quotation as well?",
  finalBody:
    "Send the products, quantities and project location, and BigTree's team will follow up with options and a quotation.",
};

const ar: typeof en = {
  breadcrumb: "ملفات CAD و3D",
  eyebrow: "موارد CAD و3D",
  headline: "ملفات CAD و3D لمنتجات BigTree",
  introBefore:
    "اطلب رسومات DWG ونماذج SketchUp وعائلات Revit وأوراق المواصفات بصيغة PDF للمنتجات الموجودة في ",
  introLink: "كتالوج BigTree",
  introAfter: ". يرسل إليك فريق المبيعات عبر البريد الإلكتروني الملفات المتوفرة لكل منتج.",
  formatsHeading: "صيغ الملفات",
  stepsHeading: "كيف تعمل الخدمة",
  steps: [
    {
      title: "ابحث عن المنتجات",
      body: "تصفّح كتالوج BigTree ودوّن أسماء المنتجات أو روابط صفحاتها.",
    },
    {
      title: "أرسل طلبك",
      body: "اختر صيغ الملفات التي تحتاجها واذكر المنتجات.",
    },
    {
      title: "استلم الملفات عبر البريد الإلكتروني",
      body: "يرسل إليك فريق المبيعات الملفات المتوفرة لكل منتج.",
    },
  ],
  browseHeading: "لم تحدد المنتجات بعد؟",
  browseBody: "ابدأ بتشكيلات الأثاث والخامات، ثم عُد بأسماء المنتجات.",
  browseFurniture: "الأثاث التجاري",
  browseMaterials: "الأقمشة والجلود والإضاءة",
  browseGuide: "كيف تُعدّ طلب عرض السعر",
  faqHeading: "أسئلة حول ملفات CAD و3D",
  faq: (f) => [
    {
      question: "ما صيغ ملفات CAD و3D التي يمكنني طلبها؟",
      answer: `${f.formats}: رسومات ثنائية الأبعاد لبرنامج AutoCAD، ونماذج ثلاثية الأبعاد لبرنامج SketchUp، وعائلات Revit، وأوراق مواصفات بصيغة PDF. يرسل فريق المبيعات الملفات المتوفرة لكل منتج تذكره.`,
    },
    {
      question: "كيف أستلم الملفات؟",
      answer:
        "يرسلها فريق المبيعات عبر البريد الإلكتروني إلى العنوان المذكور في طلبك، ويحصل كل طلب على رقم مرجعي.",
    },
    {
      question: "كيف أجد أسماء المنتجات؟",
      answer: `تصفّح كتالوج BigTree على \u2066${f.catalogue}/\u2069 وانسخ اسم كل منتج أو رابط صفحته في طلبك.`,
    },
    {
      question: "هل يمكنني طلب ملفات لعدة منتجات في وقت واحد؟",
      answer: "نعم. اذكر جميع المنتجات في طلب واحد، منتجاً في كل سطر، واختر الصيغ التي تحتاجها.",
    },
    {
      question: "هل يمكنني طلب عرض سعر أيضاً؟",
      answer: `نعم. أرسل تفاصيل مشروعك عبر واتساب على ${f.whatsapp} أو من خلال نموذج التواصل على \u2066bigtree.ae/ar/contact\u2069.`,
    },
  ],
  finalHeading: "تحتاج إلى عرض سعر أيضاً؟",
  finalBody: "أرسل المنتجات والكميات وموقع المشروع، وسيتابع معك فريق BigTree بالخيارات وعرض سعر.",
};

export const cadCopy: Record<Locale, typeof en> = { en, ar };
