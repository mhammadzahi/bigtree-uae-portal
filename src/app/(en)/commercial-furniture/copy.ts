import type { Locale } from "@/i18n/config";
import type { FaqItem } from "@/lib/json-ld";

/** Facts the FAQ quotes, in the page's language. */
type Facts = { area: string; catalogueUrl: string };

/**
 * Commercial furniture page text in English and Arabic. Every answer uses facts
 * from the catalogue or confirmed business details only.
 */
const en = {
  breadcrumb: "Commercial furniture",
  eyebrow: "Commercial furniture",
  headline: "Furniture for hotel, restaurant and office projects",
  /** The intro sentence around the link to the BigTree Group website. */
  introBefore: "Sofas, seating, tables, storage, bedroom, outdoor and leisure furniture from the",
  introLink: "BigTree Group",
  introAfter: (countries: string) =>
    `catalogue, for hospitality and workplace projects in the ${countries}.`,
  heroAlt: "Modular sofa with ribbed cushions in yellow, green and grey around a timber side unit",
  heroCaption: "From the BigTree furniture collection",
  rangesHeading: "Furniture ranges",
  rangesIntro:
    "Each range opens in the full BigTree catalogue, where you can browse every product and note references for your enquiry.",
  browseAll: "Browse all furniture",
  sectorsHeading: "Furniture by project type",
  sectorsIntro:
    "Product ranges and specification guidance for hotel, restaurant and office projects.",
  specHeading: "Specification support",
  finishesHeading: "Finishes and upholstery",
  finishesBody:
    "Many pieces are listed in several upholstery fabrics and leathers. The catalogue also includes braid patterns for seating and table tops in lava stone and terrazzo.",
  cadHeading: "CAD, 3D and specification files",
  cadBody:
    "Designers and architects can request DWG, SKP, RFA and PDF specification files for design development.",
  cadCta: "Request CAD and 3D files",
  faqHeading: "Questions about commercial furniture",
  faq: (f: Facts): FaqItem[] => [
    {
      question: "What commercial furniture does BigTree supply?",
      answer:
        "Sofas, chairs, stools and benches, tables, outdoor furniture, storage, bedroom furniture, desks, games tables and bathroom fixtures for hotel, restaurant and office projects.",
    },
    {
      question: "Does BigTree supply outdoor furniture?",
      answer:
        "Yes. The catalogue includes outdoor sofas, lounge and dining chairs, stools, dining and lounge tables and parasols, alongside outdoor lighting.",
    },
    {
      question: "Can I choose the upholstery fabric or leather?",
      answer:
        "Many seating and bedroom pieces are listed in several upholstery fabrics and leathers. Include your preferred finish in your enquiry and our team will confirm the options available for that product.",
    },
    {
      question: "Are furniture prices published?",
      answer:
        "No. Pricing is confirmed per project in a quotation. Send the products, quantities and project location to receive one.",
    },
    {
      question: "Which countries does BigTree supply furniture to?",
      answer: `BigTree serves projects across the GCC, including the ${f.area}.`,
    },
    {
      question: "Where can I see every furniture product?",
      answer: `The full BigTree catalogue, with every product in each range, is on the BigTree Group website at ${f.catalogueUrl}. Note the product names when you send an enquiry.`,
    },
    {
      question: "How can I estimate a furniture budget for my project?",
      answer:
        "Use the project estimator at bigtree.ae/project-estimator/: choose the industry, quantity and style, and our team will follow up with an estimate and the product specifications.",
    },
    {
      question: "Can I get CAD or 3D files for furniture?",
      answer:
        "Yes. Designers and architects can request DWG, SKP, RFA and PDF specification files at bigtree.ae/resources/cad-3d-models/. Our sales team emails the files.",
    },
  ],
  finalHeading: "Furnishing a hotel, restaurant or office?",
  finalBody:
    "Send the products, quantities and project location, and BigTree's team will follow up with options and a quotation.",
  estimate: "Estimate your budget",
};

const ar: typeof en = {
  breadcrumb: "الأثاث التجاري",
  eyebrow: "الأثاث التجاري",
  headline: "أثاث لمشاريع الفنادق والمطاعم والمكاتب",
  introBefore: "كنب ومقاعد وطاولات ووحدات تخزين وأثاث غرف نوم وأثاث خارجي وأثاث ترفيهي من كتالوج",
  introLink: "BigTree Group",
  introAfter: (countries) => `لمشاريع الضيافة وأماكن العمل في ${countries}.`,
  heroAlt: "كنبة معيارية بوسائد مضلعة باللون الأصفر والأخضر والرمادي حول وحدة جانبية خشبية",
  heroCaption: "من مجموعة الأثاث لدى BigTree",
  rangesHeading: "تشكيلات الأثاث",
  rangesIntro:
    "تفتح كل تشكيلة في كتالوج BigTree الكامل، حيث يمكنك تصفّح جميع المنتجات وتدوين مراجعها لطلبك.",
  browseAll: "تصفّح جميع الأثاث",
  sectorsHeading: "الأثاث حسب نوع المشروع",
  sectorsIntro: "تشكيلات المنتجات وإرشادات المواصفات لمشاريع الفنادق والمطاعم والمكاتب.",
  specHeading: "دعم المواصفات",
  finishesHeading: "التشطيبات والتنجيد",
  finishesBody:
    "تتوفر كثير من القطع بعدة أقمشة تنجيد وجلود. ويضم الكتالوج أيضاً نقوشاً مضفورة للمقاعد وأسطح طاولات من حجر اللافا والتيرازو.",
  cadHeading: "ملفات CAD و3D والمواصفات",
  cadBody:
    "يمكن للمصممين والمهندسين المعماريين طلب ملفات DWG وSKP وRFA ومواصفات PDF لتطوير التصاميم.",
  cadCta: "اطلب ملفات CAD و3D",
  faqHeading: "أسئلة حول الأثاث التجاري",
  faq: (f) => [
    {
      question: "ما الأثاث التجاري الذي توفره BigTree؟",
      answer:
        "الكنب والكراسي والمقاعد العالية والمقاعد الطويلة والطاولات والأثاث الخارجي ووحدات التخزين وأثاث غرف النوم والمكاتب وطاولات الألعاب وتجهيزات الحمّامات لمشاريع الفنادق والمطاعم والمكاتب.",
    },
    {
      question: "هل توفر BigTree أثاثاً خارجياً؟",
      answer:
        "نعم. يشمل الكتالوج كنباً خارجياً وكراسي استرخاء وطعام ومقاعد عالية وطاولات طعام واسترخاء ومظلات، إلى جانب الإضاءة الخارجية.",
    },
    {
      question: "هل يمكنني اختيار قماش التنجيد أو الجلد؟",
      answer:
        "تتوفر كثير من قطع الجلوس وغرف النوم بعدة أقمشة تنجيد وجلود. اذكر التشطيب المفضل في طلبك وسيؤكد فريقنا الخيارات المتاحة لذلك المنتج.",
    },
    {
      question: "هل أسعار الأثاث منشورة؟",
      answer:
        "لا. تُؤكَّد الأسعار لكل مشروع في عرض سعر. أرسل المنتجات والكميات وموقع المشروع لتحصل على عرض.",
    },
    {
      question: "ما الدول التي تورّد إليها BigTree الأثاث؟",
      answer: `تخدم BigTree المشاريع في دول مجلس التعاون الخليجي، ومنها ${f.area}.`,
    },
    {
      question: "أين يمكنني الاطلاع على جميع منتجات الأثاث؟",
      answer: `يتوفر كتالوج BigTree الكامل، بجميع منتجات كل تشكيلة، على موقع BigTree Group على ${f.catalogueUrl}. دوّن أسماء المنتجات عند إرسال طلبك.`,
    },
    {
      question: "كيف يمكنني تقدير ميزانية الأثاث لمشروعي؟",
      answer:
        "استخدم أداة تقدير الميزانية على \u2066bigtree.ae/ar/project-estimator/\u2069: اختر نوع المشروع والكمية والطراز، وسيتابع معك فريقنا بتقدير للتكلفة ومواصفات المنتجات.",
    },
    {
      question: "هل يمكنني الحصول على ملفات CAD أو 3D للأثاث؟",
      answer:
        "نعم. يمكن للمصممين والمهندسين المعماريين طلب ملفات DWG وSKP وRFA ومواصفات PDF من \u2066bigtree.ae/ar/resources/cad-3d-models/\u2069، ويرسل فريق المبيعات الملفات عبر البريد الإلكتروني.",
    },
  ],
  finalHeading: "تجهّز فندقاً أو مطعماً أو مكتباً؟",
  finalBody: "أرسل المنتجات والكميات وموقع المشروع، وسيتابع معك فريق BigTree بالخيارات وعرض سعر.",
  estimate: "قدّر ميزانيتك",
};

export const commercialFurnitureCopy: Record<Locale, typeof en> = { en, ar };
