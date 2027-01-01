import type { PageEntry } from "@/config/pages";

export type Article = PageEntry & {
  /** Visible headline; the shorter `title` is used for search results. */
  headline: string;
  /** One or two sentences for the Insights hub and llms.txt. */
  summary: string;
  /** ISO date the article was first published. */
  published: string;
  /** Key of the article's image, see src/components/insight-images.ts. */
  image: string;
  /** Arabic versions of the text fields, for /ar/insights/. */
  ar: { title: string; description: string; headline: string; summary: string };
};

export const insightsPath = "/insights/";

/**
 * Insights articles, newest first. Each has its own route under
 * src/app/insights/. Registered here so they reach the sitemap, the hub page,
 * llms.txt and the internal links. Content uses BigTree's confirmed facts and
 * catalogue only: no performance claims, specifications or fire ratings.
 */
export const articles: Article[] = [
  {
    path: "/insights/outdoor-furniture-materials/",
    title: "Outdoor Furniture Materials for GCC Hotels",
    headline: "Outdoor furniture materials for GCC hotels: aluminium, rope, fabrics and teak",
    description:
      "Aluminium frames, synthetic rope, textilene, olefin and acrylic fabrics, and teak: where each is used in outdoor furniture, and what to ask for GCC hotels.",
    summary:
      "The materials in BigTree's outdoor furniture, where each is used, and what to ask before you specify them for a hotel pool deck, restaurant terrace or rooftop in the GCC.",
    published: "2027-01-01",
    image: "materials",
    ar: {
      title: "خامات الأثاث الخارجي لفنادق الخليج",
      headline: "خامات الأثاث الخارجي لفنادق الخليج: الألومنيوم والحبال والأقمشة وخشب الساج",
      description:
        "هياكل الألومنيوم والحبال الصناعية وأقمشة التكستلين والأوليفين والأكريليك وخشب الساج: أين يُستخدم كل منها في الأثاث الخارجي، وما الذي تسأل عنه لفنادق الخليج.",
      summary:
        "الخامات المستخدمة في الأثاث الخارجي لدى BigTree، وأين يُستخدم كل منها، وما الذي تسأل عنه قبل تحديد مواصفاتها لسطح مسبح فندقي أو تراس مطعم أو سطح مبنى في دول الخليج.",
    },
  },
  {
    path: "/insights/what-is-ffe/",
    title: "What Is FF&E? Meaning and Procurement Guide",
    headline: "What is FF&E? Furniture, fixtures and equipment explained",
    description:
      "FF&E means furniture, fixtures and equipment: what it includes in hotels, restaurants and offices, how it differs from OS&E, and how FF&E procurement works.",
    summary:
      "What FF&E stands for, what an FF&E schedule covers, how it differs from OS&E and fit out, and the steps of FF&E procurement.",
    published: "2026-12-29",
    image: "ffe",
    ar: {
      title: "ما هو FF&E؟ دليل المعنى والتوريد",
      headline: "ما هو FF&E؟ شرح الأثاث والتجهيزات والمعدات",
      description:
        "يعني FF&E الأثاث والتجهيزات والمعدات: ما يشمله في الفنادق والمطاعم والمكاتب، وكيف يختلف عن OS&E، وكيف يتم توريد منتجات FF&E.",
      summary:
        "معنى اختصار FF&E، وما يشمله جدول FF&E، وكيف يختلف عن OS&E وأعمال التجهيز الداخلي، وخطوات توريد منتجات FF&E.",
    },
  },
  {
    path: "/insights/how-to-brief-a-project-quotation/",
    title: "How to Brief a Furniture Quotation",
    headline: "How to brief a furniture and materials quotation",
    description:
      "What to include when requesting a quotation for hotel, restaurant or office furniture, fabrics and lighting in the UAE and GCC, and what happens next.",
    summary:
      "The details that make a quotation request quick to answer: products, references, quantities, location and timeline, and how BigTree follows up.",
    published: "2026-12-08",
    image: "brief",
    ar: {
      title: "كيف تُعدّ طلب عرض سعر للأثاث",
      headline: "كيف تُعدّ طلب عرض سعر للأثاث والخامات",
      description:
        "ما يجب تضمينه عند طلب عرض سعر لأثاث وأقمشة وإضاءة الفنادق أو المطاعم أو المكاتب في الإمارات ودول الخليج، وما يحدث بعد ذلك.",
      summary:
        "التفاصيل التي تجعل الرد على طلب عرض السعر سريعاً: المنتجات والمراجع والكميات والموقع والجدول الزمني، وكيف تتابع BigTree طلبك.",
    },
  },
  {
    path: "/insights/upholstery-fabric-and-leather-types/",
    title: "Upholstery Fabric and Leather Types Guide",
    headline: "A guide to upholstery fabric, drapery and leather types",
    description:
      "Velvet, bouclé, chenille, jacquard, blackout and dimout drapery, aniline and pigmented leathers: what each term means when specifying a commercial interior.",
    summary:
      "Plain definitions of the fabric, drapery and leather types in the BigTree catalogue, to help you shortlist materials before you ask for a quotation.",
    published: "2026-12-08",
    image: "fabrics",
    ar: {
      title: "دليل أنواع أقمشة التنجيد والجلود",
      headline: "دليل أنواع أقمشة التنجيد والستائر والجلود",
      description:
        "المخمل والبوكليه والشنيل والجاكار وستائر التعتيم الكامل والجزئي وجلود الأنيلين والمصبوغة: معنى كل مصطلح عند إعداد مواصفات مشروع داخلي تجاري.",
      summary:
        "تعريفات مبسطة لأنواع الأقمشة والستائر والجلود في كتالوج BigTree، لتساعدك على اختيار الخامات قبل طلب عرض السعر.",
    },
  },
  {
    path: "/insights/outdoor-furniture-and-lighting/",
    title: "Outdoor Furniture & Lighting for Hotels",
    headline: "Planning outdoor furniture and lighting for hospitality projects",
    description:
      "Outdoor seating, tables, parasols and fabrics, and bollard, flood, in ground and step lights: planning terraces, pool decks and gardens for hotels.",
    summary:
      "The outdoor furniture and lighting types in the BigTree catalogue, and the information to gather for terraces, pool decks and gardens.",
    published: "2026-12-08",
    image: "outdoor",
    ar: {
      title: "الأثاث والإضاءة الخارجية للفنادق",
      headline: "تخطيط الأثاث والإضاءة الخارجية لمشاريع الضيافة",
      description:
        "مقاعد وطاولات ومظلات وأقمشة خارجية، وأعمدة إنارة وكشافات وإضاءة مدفونة وإضاءة للدرج: تخطيط التراسات وأسطح المسابح والحدائق في الفنادق.",
      summary:
        "أنواع الأثاث والإضاءة الخارجية في كتالوج BigTree، والمعلومات التي يجب جمعها للتراسات وأسطح المسابح والحدائق.",
    },
  },
];
