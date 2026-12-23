import { catalogueUrl } from "@/config/catalogue";
import { site } from "@/config/site";
import type { Collection } from "./index";

const product = (slug: string) => `${site.groupWebsite}/product/${slug}/`;

/**
 * AP Selection: Corian bathroom fixtures. Every fact comes from the
 * collection's products in the BigTree catalogue (bigtree-group.com,
 * selection "ap-selection"), December 2026. The catalogue names the collection
 * only by its selection code, so this page does too.
 */
export const apSelection: Collection = {
  key: "ap-selection",
  name: "AP Selection",
  path: "/collections/ap-selection/",
  title: "AP Selection: Corian Bathroom Fixtures",
  description:
    "Sample Corian washbasins, countertops, bathtubs, shower trays and mirrors from the AP Selection, for hotel and residential bathrooms in the UAE and GCC.",
  summary:
    "Corian washbasins, countertops, bathtubs, shower trays, mirrors and bathroom accessories.",
  categories: "Bathroom fixtures",
  headline: "AP Selection: Corian bathroom fixtures",
  intro:
    "Washbasins, countertops, bathtubs, shower trays, mirrors and accessories made in Corian Solid Surface, from the BigTree catalogue, for hotel, contract and residential bathrooms.",
  heroAlt:
    "Warm grey bathroom with a built-in bathtub, a wall niche and a wall-hung countertop with two basins below lit mirrors",
  facts: [
    {
      title: "Product types",
      body: "Washbasins, countertops, bathtubs, shower trays, mirrors and bathroom accessories",
    },
    { title: "Material", body: "Corian Solid Surface" },
    {
      title: "Finishes",
      body: "Corian colours such as Glacier White, Cameo White and Bone, and deco finishes such as Domino Terrazzo and Neutral Concrete",
    },
    { title: "Projects", body: "Contract, hospitality and residential interiors, for indoor use" },
    {
      title: "Sizes",
      body: "Bathtub systems are made in customisable dimensions. Freestanding bathtubs, countertop bowls and integrated washbasins come in the listed sizes only.",
    },
  ],
  types: [
    {
      title: "Washbasins",
      body: "Freestanding washbasins on a Corian base, above-counter basins, countertop bowls and sinks, and washbasins integrated into the top in one or two colours.",
    },
    {
      title: "Countertops",
      body: "Wall-hung tops fitted with brackets and over-countertops, with front drawer, pocket and buttonhole options.",
    },
    {
      title: "Bathtubs",
      body: "Freestanding bathtubs in Glacier White, and bathtub systems in customisable dimensions with a customisable drain and overflow position.",
    },
    {
      title: "Shower trays",
      body: "Traditional and step versions with a push drain in Corian, for floor-level or over-floor installation.",
    },
    {
      title: "Mirrors",
      body: "Mirrors with Corian frames, including the circular Ring and the curved Ovoide, available with LED light.",
    },
    {
      title: "Accessories",
      body: "Shower benches, boxes with lids, drawer organisers and other accessories in Corian.",
    },
  ],
  samples: [
    {
      key: "icube",
      title: "Icube Freestanding",
      items: "Freestanding washbasin on a Corian base, with a wall or floor drain connection",
      href: product("freestanding-washbasin-icube"),
      alt: "Square white freestanding washbasin with a tall chrome tap",
      ar: {
        title: "Icube Freestanding",
        items: "مغسلة قائمة على قاعدة من Corian، بتوصيل تصريف في الجدار أو الأرضية",
        alt: "مغسلة قائمة مربعة بيضاء مع صنبور كروم طويل",
      },
    },
    {
      key: "magnum",
      title: "Magnum",
      items:
        "Countertop bowl, 60 × 38 × 16 cm, in Glacier White, for over-counter or semi-recessed installation",
      href: product("magnum"),
      alt: "Oval white countertop bowl on a white wall-hung top",
      ar: {
        title: "Magnum",
        items:
          "مغسلة سطحية بمقاس 60 × 38 × 16 سم، باللون Glacier White، للتركيب فوق السطح أو شبه الغائر",
        alt: "مغسلة سطحية بيضاوية بيضاء على سطح معلّق أبيض",
      },
    },
    {
      key: "prisma",
      title: "Prisma – H.15cm",
      items: "Wall-hung countertop, 15 cm high, fitted with brackets or installed on a base",
      href: product("prisma-h-15cm"),
      alt: "White wall-hung countertop with an angled front edge",
      ar: {
        title: "Prisma – H.15cm",
        items: "سطح معلّق بارتفاع 15 سم، يُثبَّت بحوامل أو على قاعدة",
        alt: "سطح معلّق أبيض بحافة أمامية مائلة",
      },
    },
    {
      key: "minioide",
      title: "Minioide",
      items: "Freestanding bathtub, 155 × 75 × 55 cm, in Glacier White",
      href: product("freestanding-bathtub-minioide"),
      alt: "White oval freestanding bathtub with a floor-standing tap and a small bench",
      ar: {
        title: "Minioide",
        items: "حوض استحمام قائم بمقاس 155 × 75 × 55 سم، باللون Glacier White",
        alt: "حوض استحمام قائم بيضاوي أبيض مع صنبور أرضي ومقعد صغير",
      },
    },
    {
      key: "slice-step",
      title: "Slice Step",
      items: "Shower tray with removable slats, installed floor-standing or flush with the floor",
      href: product("shower-tray-slice-step"),
      alt: "White shower tray with a slatted top in the corner of a grey room",
      ar: {
        title: "Slice Step",
        items: "قاعدة دش بشرائح قابلة للإزالة، تُركَّب فوق الأرضية أو بمستواها",
        alt: "قاعدة دش بيضاء بسطح من الشرائح في زاوية غرفة رمادية",
      },
    },
    {
      key: "ring",
      title: "Ring",
      items: "Circular mirror, 70 or 150 cm across, with a perimeter LED version",
      href: product("specchi-mirror-ring"),
      alt: "Round mirror with a slim frame and a warm light around its edge",
      ar: {
        title: "Ring",
        items: "مرآة دائرية بقطر 70 أو 150 سم، مع نسخة بإضاءة LED محيطية",
        alt: "مرآة دائرية بإطار رفيع وإضاءة دافئة حول حافتها",
      },
    },
  ],
  catalogueHref: `${site.groupWebsite}/selection/ap-selection/`,
  more: [
    {
      label: "All AP Selection products",
      href: `${site.groupWebsite}/selection/ap-selection/`,
      ar: { label: "جميع منتجات AP Selection" },
    },
    {
      label: "Bathroom fixtures",
      href: `${catalogueUrl}/furniture/fixtures/`,
      ar: { label: "تجهيزات الحمّامات" },
    },
  ],
  related: [
    {
      label: "Hotel furniture",
      href: "/commercial-furniture/hotel-furniture-uae/",
      ar: { label: "أثاث الفنادق" },
    },
    {
      label: "Commercial furniture",
      href: "/commercial-furniture/",
      ar: { label: "الأثاث التجاري" },
    },
    {
      label: "How to brief a furniture and materials quotation",
      href: "/insights/how-to-brief-a-project-quotation/",
      ar: { label: "كيف تُعدّ طلب عرض سعر للأثاث والخامات" },
    },
  ],
  faq: [
    {
      question: "What is the AP Selection?",
      answer:
        "A collection of bathroom fixtures in the BigTree catalogue, made in Corian Solid Surface: washbasins, countertops, bathtubs, shower trays, mirrors and accessories for contract, hospitality and residential projects.",
    },
    {
      question: "What are AP Selection fixtures made of?",
      answer:
        "Corian Solid Surface. The catalogue lists Corian colours such as Glacier White and deco finishes such as Domino Terrazzo. Freestanding bathtubs and some bowls are made only in Glacier White.",
    },
    {
      question: "Can AP Selection fixtures be made to custom sizes?",
      answer:
        "Bathtub systems are available in customisable dimensions, and their drain and overflow position can be customised. Freestanding bathtubs, countertop bowls and integrated washbasins are only available in the sizes listed in the catalogue.",
    },
    {
      question: "Are AP Selection fixtures suitable for hotels?",
      answer:
        "Yes. The catalogue lists every AP Selection product for contract, hospitality and residential interiors, for indoor use.",
    },
    {
      question: "Where can I see every AP Selection product?",
      answer:
        "This page shows a sample. Every AP Selection product, with its sizes and finishes, is in the BigTree catalogue on bigtree-group.com. Note the product names for your enquiry.",
    },
    {
      question: "How do I get a price or CAD files?",
      answer:
        "Prices are confirmed per project in a quotation: send the products, quantities and project location by WhatsApp or through the contact form. DWG, SketchUp, Revit and PDF files can be requested through the CAD and 3D form.",
    },
  ],
  ar: {
    title: "AP Selection: تجهيزات حمّامات من Corian",
    description:
      "نماذج من مغاسل وأسطح وأحواض استحمام وقواعد دش ومرايا من Corian ضمن AP Selection، لحمّامات الفنادق والمنازل في الإمارات ودول الخليج.",
    summary: "مغاسل وأسطح وأحواض استحمام وقواعد دش ومرايا وإكسسوارات حمّام من Corian.",
    categories: "تجهيزات الحمّامات",
    headline: "AP Selection: تجهيزات حمّامات من Corian",
    intro:
      "مغاسل وأسطح وأحواض استحمام وقواعد دش ومرايا وإكسسوارات مصنوعة من Corian Solid Surface، من كتالوج BigTree، لحمّامات الفنادق والمشاريع التجارية والسكنية.",
    heroAlt:
      "حمّام بلون رمادي دافئ مع حوض استحمام مدمج وكوّة جدارية وسطح معلّق بمغسلتين أسفل مرايا مضاءة",
    facts: [
      {
        title: "أنواع المنتجات",
        body: "مغاسل وأسطح وأحواض استحمام وقواعد دش ومرايا وإكسسوارات حمّام",
      },
      { title: "الخامة", body: "Corian Solid Surface" },
      {
        title: "التشطيبات",
        body: "ألوان Corian مثل Glacier White وCameo White وBone، وتشطيبات زخرفية مثل Domino Terrazzo وNeutral Concrete",
      },
      {
        title: "المشاريع",
        body: "المساحات الداخلية التجارية والفندقية والسكنية، للاستخدام الداخلي",
      },
      {
        title: "المقاسات",
        body: "تُصنع أنظمة أحواض الاستحمام بمقاسات قابلة للتخصيص. أما أحواض الاستحمام القائمة والمغاسل السطحية والمغاسل المدمجة فتتوفر بالمقاسات المدرجة فقط.",
      },
    ],
    types: [
      {
        title: "المغاسل",
        body: "مغاسل قائمة على قاعدة من Corian، ومغاسل فوق السطح، ومغاسل سطحية، ومغاسل مدمجة في السطح بلون واحد أو بلونين.",
      },
      {
        title: "الأسطح",
        body: "أسطح معلّقة تُثبَّت بحوامل وأسطح علوية، مع خيارات الدرج الأمامي والجيب وفتحة التمرير.",
      },
      {
        title: "أحواض الاستحمام",
        body: "أحواض استحمام قائمة باللون Glacier White، وأنظمة أحواض استحمام بمقاسات قابلة للتخصيص مع إمكانية تخصيص موضع التصريف والفائض.",
      },
      {
        title: "قواعد الدش",
        body: "نسخ تقليدية ونسخ بدرجة، مع تصريف بالضغط من Corian، للتركيب بمستوى الأرضية أو فوقها.",
      },
      {
        title: "المرايا",
        body: "مرايا بإطارات من Corian، منها Ring الدائرية وOvoide المنحنية، وتتوفر بإضاءة LED.",
      },
      {
        title: "الإكسسوارات",
        body: "مقاعد للدش وصناديق بأغطية ومنظِّمات للأدراج وإكسسوارات أخرى من Corian.",
      },
    ],
    faq: [
      {
        question: "ما هي مجموعة AP Selection؟",
        answer:
          "مجموعة من تجهيزات الحمّامات في كتالوج BigTree مصنوعة من Corian Solid Surface: مغاسل وأسطح وأحواض استحمام وقواعد دش ومرايا وإكسسوارات للمشاريع التجارية والفندقية والسكنية.",
      },
      {
        question: "مما تُصنع تجهيزات AP Selection؟",
        answer:
          "من Corian Solid Surface. ويُدرج الكتالوج ألوان Corian مثل Glacier White وتشطيبات زخرفية مثل Domino Terrazzo. وتُصنع أحواض الاستحمام القائمة وبعض المغاسل السطحية باللون Glacier White فقط.",
      },
      {
        question: "هل يمكن تصنيع تجهيزات AP Selection بمقاسات خاصة؟",
        answer:
          "تتوفر أنظمة أحواض الاستحمام بمقاسات قابلة للتخصيص، ويمكن تخصيص موضع التصريف والفائض فيها. أما أحواض الاستحمام القائمة والمغاسل السطحية والمغاسل المدمجة فتتوفر بالمقاسات المدرجة في الكتالوج فقط.",
      },
      {
        question: "هل تناسب تجهيزات AP Selection الفنادق؟",
        answer:
          "نعم. يُدرج الكتالوج جميع منتجات AP Selection للمساحات الداخلية التجارية والفندقية والسكنية، للاستخدام الداخلي.",
      },
      {
        question: "أين أجد جميع منتجات AP Selection؟",
        answer:
          "تعرض هذه الصفحة نماذج فقط. وتجد جميع منتجات AP Selection بمقاساتها وتشطيباتها في كتالوج BigTree على bigtree-group.com. دوّن أسماء المنتجات لإرفاقها بطلبك.",
      },
      {
        question: "كيف أحصل على السعر أو ملفات CAD؟",
        answer:
          "تُحدَّد الأسعار لكل مشروع في عرض سعر: أرسل المنتجات والكميات وموقع المشروع عبر واتساب أو نموذج التواصل. ويمكن طلب ملفات DWG وSketchUp وRevit وPDF عبر نموذج طلب ملفات CAD و3D.",
      },
    ],
  },
};
