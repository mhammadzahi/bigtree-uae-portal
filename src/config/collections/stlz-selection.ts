import { catalogueUrl } from "@/config/catalogue";
import { site } from "@/config/site";
import type { Collection } from "./index";

const product = (slug: string) => `${site.groupWebsite}/product/${slug}/`;

const allProducts = `${site.groupWebsite}/selection/stlz-selection/`;

const leathers = `${catalogueUrl}/leathers`;

/**
 * STLZ Selection: furniture leathers. Every fact comes from the collection's
 * products in the BigTree catalogue (bigtree-group.com, selection
 * "stlz-selection"), December 2026. Products are named by colour code, so
 * sample titles put the leather line first (the line is the product's child
 * "collection" term). Line descriptions are shared by every colour in a line;
 * thicknesses are quoted only where a line's description gives one. Every
 * leather is tagged Flame Retardant, with no test standard named; the Prestige
 * embossings and Fantasy laminates carry no feature tags.
 */
export const stlzSelection: Collection = {
  key: "stlz-selection",
  name: "STLZ Selection",
  path: "/collections/stlz-selection/",
  title: "STLZ Selection: Upholstery Leathers",
  description:
    "Sample pure aniline, semi-aniline, nubuck and pigmented upholstery leathers from the STLZ Selection, for hotel, office and home projects in the UAE and GCC.",
  summary:
    "Pure aniline, semi-aniline, nubuck, and pigmented and printed leathers for upholstery and wall panels, listed as flame retardant, plus embossed and laminated designs.",
  categories: "Upholstery leathers",
  headline: "STLZ Selection: upholstery leathers",
  intro:
    "Pure aniline, semi-aniline, nubuck, and pigmented and printed leathers for upholstery and wall panels, plus embossed and laminated designs, from the BigTree catalogue, for hotel, office, residential and marine interiors.",
  heroAlt: "Folds of dark red leather with a woven-look embossed pattern",
  facts: [
    {
      title: "Product types",
      body: "Pure aniline, semi-aniline, nubuck, and pigmented and printed furniture leathers, plus embossed and laminated designs",
    },
    {
      title: "Leather lines",
      body: "Select, Orlando, Sierra, Softy, Scozia, Atlas, Cervo, Divina, Tundra, Vegetal and Velvet, plus the Prestige embossings and Fantasy laminates. Each line comes in several colours.",
    },
    {
      title: "Uses",
      body: "The catalogue lists the leathers for upholstery and wall panels, with colour fastness and durability.",
    },
    {
      title: "Fire performance",
      body: "Every leather is listed as flame retardant in the catalogue. The product pages don't name a test standard: ask BigTree for certificates.",
    },
    {
      title: "Projects",
      body: "Contract, commercial, hospitality, residential and interior marine projects. The Select, Orlando, Scozia and Atlas lines are also listed for aviation.",
    },
  ],
  types: [
    {
      title: "Pure aniline",
      body: "Cervo, Divina, Tundra and Vegetal: leathers with a natural grain and a soft touch. Natural markings, colour variation and a patina over time are part of their character.",
    },
    {
      title: "Nubuck",
      body: "Velvet: an aniline hide lightly sanded for a soft, warm touch.",
    },
    {
      title: "Semi-aniline",
      body: "Select, Orlando, Sierra and Softy: nappa and furniture leathers for everyday upholstery. Sierra is 1.7 to 1.9 mm thick, and Softy is described as an extremely thick nappa.",
    },
    {
      title: "Pigmented and printed",
      body: "Scozia and Atlas: robust leathers for intensive daily use. Atlas has a rough grain and a protective layer, and is 1.4 to 1.6 mm thick.",
    },
    {
      title: "Embossed",
      body: "Prestige: embossed patterns, such as woven looks, offered on the colours of several lines, including Vegetal, Velvet, Tundra and Orlando.",
    },
    {
      title: "Laminated",
      body: "Fantasy: laminated designs, such as snakeskin and zebra looks, offered on the colours of the Velvet line.",
    },
  ],
  samples: [
    {
      key: "select",
      title: "Select 350",
      items:
        "Semi-aniline nappa leather with a smooth grain, easy to care for, listed as flame retardant and for aviation use",
      href: product("350-6"),
      alt: "Navy blue leather with a pebbled grain",
      ar: {
        title: "Select 350",
        items:
          "جلد نابا شبه أنيلين بحبيبات ناعمة وسهل العناية، مُدرج كمقاوم للهب وللاستخدام في الطائرات",
        alt: "جلد أزرق كحلي بحبيبات بارزة",
      },
    },
    {
      key: "divina",
      title: "Divina D705",
      items:
        "Pure aniline leather with a silky soft feel and a 100% natural grain, listed as flame retardant",
      href: product("d705"),
      alt: "Smooth ochre leather with a soft, even surface",
      ar: {
        title: "Divina D705",
        items: "جلد أنيلين خالص بملمس حريري ناعم وحبيبات طبيعية 100%، مُدرج كمقاوم للهب",
        alt: "جلد أملس بلون المغرة بسطح ناعم ومتجانس",
      },
    },
    {
      key: "velvet",
      title: "Velvet 506",
      items:
        "Nubuck leather, an aniline hide lightly sanded for a soft touch, listed as flame retardant",
      href: product("506"),
      alt: "Taupe brown nubuck leather with a soft matt surface",
      ar: {
        title: "Velvet 506",
        items: "جلد نوبوك من جلد أنيلين مصنفر صنفرة خفيفة لملمس ناعم، مُدرج كمقاوم للهب",
        alt: "جلد نوبوك بني رمادي بسطح مطفأ ناعم",
      },
    },
    {
      key: "atlas",
      title: "Atlas A748",
      items:
        "Pigmented and printed leather with a rough grain and a protective layer, 1.4 to 1.6 mm thick, listed as flame retardant",
      href: product("a748"),
      alt: "Burnt orange leather with a pronounced pebbled grain",
      ar: {
        title: "Atlas A748",
        items:
          "جلد مصبوغ ومطبوع بحبيبات خشنة وطبقة حماية، بسماكة من 1.4 إلى 1.6 مم، مُدرج كمقاوم للهب",
        alt: "جلد برتقالي محروق بحبيبات بارزة واضحة",
      },
    },
    {
      key: "orlando",
      title: "Orlando 44020",
      items:
        "Supple semi-aniline leather with a smooth grain and a resistant top layer for intensive daily use, listed as flame retardant",
      href: product("44020"),
      alt: "Smooth dark teal leather",
      ar: {
        title: "Orlando 44020",
        items:
          "جلد شبه أنيلين مرن بحبيبات ناعمة وطبقة علوية مقاومة للاستخدام اليومي المكثف، مُدرج كمقاوم للهب",
        alt: "جلد أملس بلون أزرق مخضر داكن",
      },
    },
    {
      key: "prestige",
      title: "Prestige Trec Europa",
      items: "Woven-look embossing, one of the Prestige embossed designs",
      href: product("trec-europa"),
      alt: "Rust brown leather embossed with a woven basket pattern",
      ar: {
        title: "Prestige Trec Europa",
        items: "نقشة بارزة بمظهر منسوج، من تصاميم Prestige المنقوشة",
        alt: "جلد بني صدئي منقوش بنقشة سلة منسوجة",
      },
    },
  ],
  catalogueHref: allProducts,
  more: [
    {
      label: "All STLZ Selection products",
      href: allProducts,
      ar: { label: "جميع منتجات STLZ Selection" },
    },
    {
      label: "Pure aniline leathers",
      href: `${leathers}/pure-aniline-leathers/`,
      ar: { label: "جلود الأنيلين الخالص" },
    },
    {
      label: "Semi-aniline leathers",
      href: `${leathers}/semi-aniline-leathers/`,
      ar: { label: "جلود شبه الأنيلين" },
    },
    {
      label: "Pigmented and printed leathers",
      href: `${leathers}/pigmented-and-printed/`,
      ar: { label: "الجلود المصبوغة والمطبوعة" },
    },
    {
      label: "Velvet leathers",
      href: `${leathers}/velvet-leathers/`,
      ar: { label: "الجلود المخملية" },
    },
    {
      label: "Laminated and embossed leathers",
      href: `${leathers}/laminate-embossed/`,
      ar: { label: "الجلود المغلّفة والمنقوشة" },
    },
  ],
  related: [
    {
      label: "Materials",
      href: "/materials/",
      ar: { label: "الخامات" },
    },
    {
      label: "A guide to upholstery fabric, drapery and leather types",
      href: "/insights/upholstery-fabric-and-leather-types/",
      ar: { label: "دليل أنواع أقمشة التنجيد والستائر والجلود" },
    },
    {
      label: "Hotel furniture",
      href: "/commercial-furniture/hotel-furniture-uae/",
      ar: { label: "أثاث الفنادق" },
    },
    {
      label: "Office furniture",
      href: "/commercial-furniture/office-furniture-uae/",
      ar: { label: "أثاث المكاتب" },
    },
  ],
  faq: [
    {
      question: "What is the STLZ Selection?",
      answer:
        "A collection of furniture leathers in the BigTree catalogue: pure aniline, semi-aniline, nubuck, and pigmented and printed leathers for upholstery and wall panels, plus embossed and laminated designs.",
    },
    {
      question: "Are STLZ Selection leathers flame retardant?",
      answer:
        "Every leather in the collection is listed as flame retardant in the catalogue, but the product pages don't name a test standard. Ask BigTree for the test certificates your project or local authority requires before you specify.",
    },
    {
      question: "What is the difference between pure aniline, semi-aniline and pigmented leather?",
      answer:
        "Pure aniline leather is dyed through with no pigmented surface coat, so its natural grain and markings stay visible. Semi-aniline leather has a light surface coat that evens out the colour while keeping much of the natural look. Pigmented leather has a surface coat that gives an even colour.",
    },
    {
      question: "Which STLZ leathers are listed for aviation and marine interiors?",
      answer:
        "Every leather is listed for interior marine use. The Select, Orlando, Scozia and Atlas lines are also listed for aviation. Ask BigTree for the certificates each project requires.",
    },
    {
      question: "Where can I see every STLZ Selection leather?",
      answer:
        "This page shows a sample. Every STLZ Selection leather is in the BigTree catalogue on bigtree-group.com. Products are named by colour code within each leather line, such as Select 350: note the line and code for your enquiry.",
    },
    {
      question: "How do I get a price?",
      answer:
        "Prices are confirmed per project in a quotation: send the leather lines and colour codes, the quantity and the project location by WhatsApp or through the contact form.",
    },
  ],
  ar: {
    title: "STLZ Selection: جلود للتنجيد",
    description:
      "نماذج من جلود الأنيلين الخالص وشبه الأنيلين والنوبوك والجلود المصبوغة للتنجيد ضمن STLZ Selection، لمشاريع الفنادق والمكاتب والمنازل في الإمارات والخليج.",
    summary:
      "جلود أنيلين خالص وشبه أنيلين ونوبوك وجلود مصبوغة ومطبوعة للتنجيد وألواح الجدران، مُدرجة كمقاومة للهب، إضافة إلى تصاميم منقوشة ومغلّفة.",
    categories: "جلود التنجيد",
    headline: "STLZ Selection: جلود للتنجيد",
    intro:
      "جلود أنيلين خالص وشبه أنيلين ونوبوك وجلود مصبوغة ومطبوعة للتنجيد وألواح الجدران، إضافة إلى تصاميم منقوشة ومغلّفة، من كتالوج BigTree، للمساحات الداخلية في الفنادق والمكاتب والمنازل والسفن.",
    heroAlt: "طيّات من جلد أحمر داكن بنقشة بارزة بمظهر منسوج",
    facts: [
      {
        title: "أنواع المنتجات",
        body: "جلود أثاث أنيلين خالص وشبه أنيلين ونوبوك ومصبوغة ومطبوعة، إضافة إلى تصاميم منقوشة ومغلّفة",
      },
      {
        title: "خطوط الجلود",
        body: "Select وOrlando وSierra وSofty وScozia وAtlas وCervo وDivina وTundra وVegetal وVelvet، إضافة إلى نقشات Prestige وتصاميم Fantasy المغلّفة. ويتوفر كل خط بعدة ألوان.",
      },
      {
        title: "الاستخدامات",
        body: "يُدرج الكتالوج الجلود للتنجيد وألواح الجدران، مع ثبات الألوان والمتانة.",
      },
      {
        title: "الأداء أمام الحريق",
        body: "يُدرج الكتالوج جميع الجلود كمقاومة للهب، ولا تذكر صفحات المنتجات معيار الاختبار: اطلب الشهادات من BigTree.",
      },
      {
        title: "المشاريع",
        body: "المشاريع التجارية والفندقية والسكنية والمساحات الداخلية في السفن. وتُدرج خطوط Select وOrlando وScozia وAtlas أيضًا للاستخدام في الطائرات.",
      },
    ],
    types: [
      {
        title: "أنيلين خالص",
        body: "Cervo وDivina وTundra وVegetal: جلود بحبيبات طبيعية وملمس ناعم. والعلامات الطبيعية وتفاوت اللون والعتق مع مرور الوقت جزء من طابعها.",
      },
      {
        title: "نوبوك",
        body: "Velvet: جلد أنيلين مصنفر صنفرة خفيفة لملمس ناعم ودافئ.",
      },
      {
        title: "شبه أنيلين",
        body: "Select وOrlando وSierra وSofty: جلود نابا وجلود أثاث للتنجيد اليومي. وسماكة Sierra من 1.7 إلى 1.9 مم، ويوصف Softy بأنه جلد نابا سميك جدًا.",
      },
      {
        title: "مصبوغ ومطبوع",
        body: "Scozia وAtlas: جلود متينة للاستخدام اليومي المكثف. ولجلد Atlas حبيبات خشنة وطبقة حماية، وسماكته من 1.4 إلى 1.6 مم.",
      },
      {
        title: "منقوش",
        body: "Prestige: نقشات بارزة، منها نقشات بمظهر منسوج، تُقدَّم على ألوان عدة خطوط، منها Vegetal وVelvet وTundra وOrlando.",
      },
      {
        title: "مغلّف",
        body: "Fantasy: تصاميم مغلّفة، منها نقشات بمظهر جلد الثعبان والحمار الوحشي، تُقدَّم على ألوان خط Velvet.",
      },
    ],
    faq: [
      {
        question: "ما هي مجموعة STLZ Selection؟",
        answer:
          "مجموعة من جلود الأثاث في كتالوج BigTree: جلود أنيلين خالص وشبه أنيلين ونوبوك وجلود مصبوغة ومطبوعة للتنجيد وألواح الجدران، إضافة إلى تصاميم منقوشة ومغلّفة.",
      },
      {
        question: "هل جلود STLZ Selection مقاومة للهب؟",
        answer:
          "يُدرج الكتالوج جميع جلود المجموعة كمقاومة للهب، لكن صفحات المنتجات لا تذكر معيار الاختبار. اطلب من BigTree شهادات الاختبار التي يتطلبها مشروعك أو الجهة المختصة قبل اعتماد الجلد.",
      },
      {
        question: "ما الفرق بين جلد الأنيلين الخالص وشبه الأنيلين والجلد المصبوغ؟",
        answer:
          "جلد الأنيلين الخالص مصبوغ في عمقه دون طبقة سطحية مصبوغة، فتبقى حبيباته وعلاماته الطبيعية ظاهرة. ولجلد شبه الأنيلين طبقة سطحية خفيفة توحّد اللون وتحافظ على كثير من مظهره الطبيعي. أما الجلد المصبوغ فله طبقة سطحية تمنحه لونًا متجانسًا.",
      },
      {
        question: "أي جلود STLZ مُدرجة للمساحات الداخلية في الطائرات والسفن؟",
        answer:
          "تُدرج جميع الجلود للاستخدام الداخلي في السفن. وتُدرج خطوط Select وOrlando وScozia وAtlas أيضًا للاستخدام في الطائرات. اطلب من BigTree الشهادات التي يتطلبها كل مشروع.",
      },
      {
        question: "أين أجد جميع جلود STLZ Selection؟",
        answer:
          "تعرض هذه الصفحة نماذج فقط. وتجد جميع جلود STLZ Selection في كتالوج BigTree على bigtree-group.com. وتُسمّى المنتجات برمز اللون ضمن كل خط، مثل Select 350، فدوّن الخط والرمز لإرفاقهما بطلبك.",
      },
      {
        question: "كيف أحصل على السعر؟",
        answer:
          "تُحدَّد الأسعار لكل مشروع في عرض سعر: أرسل خطوط الجلود ورموز ألوانها والكمية وموقع المشروع عبر واتساب أو نموذج التواصل.",
      },
    ],
  },
};
