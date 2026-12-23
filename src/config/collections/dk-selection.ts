import { catalogueUrl } from "@/config/catalogue";
import { site } from "@/config/site";
import type { Collection } from "./index";

const product = (slug: string) => `${site.groupWebsite}/product/${slug}/`;

const allProducts = `${site.groupWebsite}/selection/dk-selection/`;

/**
 * DK Selection: upholstery and curtain fabrics. Every fact comes from the
 * collection's products in the BigTree catalogue (bigtree-group.com,
 * selection "dk-selection"), December 2026. Products are named by colour, so
 * sample titles put the fabric line first (the line is the product's
 * "collection" term). Sample specs (Martindale, OEKO-TEX, heights) are quoted
 * from each product's description. Flame retardant is tagged on many fabrics
 * but not all; only some product pages name a test standard.
 */
export const dkSelection: Collection = {
  key: "dk-selection",
  name: "DK Selection",
  path: "/collections/dk-selection/",
  title: "DK Selection: Upholstery and Curtain Fabrics",
  description:
    "Sample velvet, bouclé, woven, faux leather, sheer and outdoor fabrics from the DK Selection, for hotel, office and residential projects in the UAE and GCC.",
  summary:
    "Velvet, woven, bouclé, chenille, jacquard and faux leather upholstery fabrics, sheers, dimout and blackout curtain fabrics, and outdoor fabrics.",
  categories: "Upholstery and curtain fabrics",
  headline: "DK Selection: upholstery and curtain fabrics",
  intro:
    "Velvet, woven, bouclé, chenille, jacquard and faux leather upholstery fabrics, sheers, dimout and blackout curtain fabrics, and outdoor fabrics from the BigTree catalogue, for hotel, office and residential interiors.",
  heroAlt:
    "Living room with sheer curtains in a pebble pattern, a taupe corner sofa and a dark coffee table",
  facts: [
    {
      title: "Product types",
      body: "Woven, velvet, chenille, bouclé, jacquard, mélange and knitted upholstery fabrics, faux leather, and curtain fabrics from sheers to dimout and blackout",
    },
    {
      title: "Composition",
      body: "Mostly polyester, with cotton, acrylic, viscose, linen, wool, silk and polyamide. Some lines are made of Trevira CS or FR polyester, and some of recycled fibres.",
    },
    {
      title: "Performance",
      body: "Product pages list properties such as colour fastness, durability and seam slippage, and for some lines Martindale rub counts and OEKO-TEX Standard 100 certification.",
    },
    {
      title: "Fire performance",
      body: "Many fabrics, including the Trevira CS and FR polyester lines, are listed as flame retardant in the catalogue. Some product pages name the test standard; for the rest, ask BigTree for certificates.",
    },
    {
      title: "Projects",
      body: "Contract, hospitality, workplace and residential interiors. Some lines are also listed for healthcare, interior marine, aviation or outdoor use.",
    },
  ],
  types: [
    {
      title: "Woven upholstery",
      body: "Plain and patterned woven fabrics for sofas, chairs and cushions, from textured plains to houndstooth and geometric designs, including Trevira CS lines.",
    },
    {
      title: "Velvet and chenille",
      body: "Velvets and soft chenilles for upholstery and decorative use.",
    },
    {
      title: "Bouclé and mélange",
      body: "Bouclé fabrics with a looped pile, suited to rounded and organic furniture shapes, and mélange fabrics with a mixed-colour look.",
    },
    {
      title: "Faux leather",
      body: "Faux leather and leather-look fabrics, including polyurethane and PVC coated types.",
    },
    {
      title: "Curtain fabrics",
      body: "Sheers and translucent fabrics, plain and patterned curtain fabrics, dimout and blackout fabrics, and linings.",
    },
    {
      title: "Outdoor fabrics",
      body: "Fabrics listed for outdoor use and weather resistance, such as the Grado jacquard, for outdoor upholstery, cushions and awnings.",
    },
  ],
  samples: [
    {
      key: "scot",
      title: "Scot Caribbean 34",
      items:
        "Plain polyester velvet for upholstery, rated at 45,000 Martindale cycles, OEKO-TEX Standard 100 certified and listed as flame retardant",
      href: product("caribbean-34"),
      alt: "Plain cobalt blue velvet with a soft sheen",
      ar: {
        title: "Scot Caribbean 34",
        items:
          "قماش مخمل سادة من البوليستر للتنجيد، بمقاومة 45,000 دورة Martindale، وحاصل على شهادة OEKO-TEX Standard 100، ومُدرج كمقاوم للهب",
        alt: "قماش مخمل سادة بلون أزرق كوبالتي بلمعة ناعمة",
      },
    },
    {
      key: "breve",
      title: "Breve Pine 45",
      items:
        "Bouclé upholstery fabric with a dense weave and a soft loop pile, in acrylic and polyester",
      href: product("pine-45-2"),
      alt: "Olive green fabric with a dense looped texture",
      ar: {
        title: "Breve Pine 45",
        items: "قماش بوكليه للتنجيد بنسيج كثيف ووبر حلقي ناعم، من الأكريليك والبوليستر",
        alt: "قماش أخضر زيتوني بملمس حلقي كثيف",
      },
    },
    {
      key: "praga",
      title: "Praga FR 13",
      items: "Houndstooth upholstery fabric in Trevira CS, listed as flame retardant",
      href: product("13-11"),
      alt: "Black and white houndstooth fabric",
      ar: {
        title: "Praga FR 13",
        items: "قماش تنجيد بنقشة houndstooth من ألياف Trevira CS، مُدرج كمقاوم للهب",
        alt: "قماش بنقشة houndstooth بالأسود والأبيض",
      },
    },
    {
      key: "underground",
      title: "Underground Periwinkle 211",
      items:
        "Faux leather fabric in cotton and polyester, rated at 50,000 Martindale cycles and OEKO-TEX Standard 100 certified",
      href: product("periwinkle-211"),
      alt: "Blue faux leather with a mottled, marbled surface",
      ar: {
        title: "Underground Periwinkle 211",
        items:
          "قماش جلد صناعي من القطن والبوليستر، بمقاومة 50,000 دورة Martindale، وحاصل على شهادة OEKO-TEX Standard 100",
        alt: "جلد صناعي أزرق بسطح مُبقّع يشبه الرخام",
      },
    },
    {
      key: "wibo",
      title: "Wibo 680",
      items:
        "Translucent polyester sheer with an embroidered modern motif, in a height of about 300 cm",
      href: product("680-13"),
      alt: "Translucent grey sheer embroidered with white wave-like motifs",
      ar: {
        title: "Wibo 680",
        items: "قماش ستائر شفاف من البوليستر بزخرفة عصرية مطرّزة، بارتفاع يقارب 300 سم",
        alt: "قماش ستائر شفاف رمادي مطرّز بزخارف بيضاء تشبه الأمواج",
      },
    },
    {
      key: "grado",
      title: "Grado Black 992",
      items:
        "Outdoor polypropylene jacquard with a herringbone pattern, a waterproof finish and resistance to sunlight and to sea and chlorinated water",
      href: product("black-992"),
      alt: "Dark herringbone jacquard with fine pale stripes",
      ar: {
        title: "Grado Black 992",
        items:
          "قماش جاكار خارجي من البولي بروبيلين بنقشة عظمة السمكة، بتشطيب مقاوم للماء ومقاومة لأشعة الشمس ولمياه البحر والمياه المعالجة بالكلور",
        alt: "قماش جاكار داكن بنقشة عظمة السمكة وخطوط فاتحة دقيقة",
      },
    },
  ],
  catalogueHref: allProducts,
  more: [
    {
      label: "All DK Selection products",
      href: allProducts,
      ar: { label: "جميع منتجات DK Selection" },
    },
    {
      label: "Woven fabrics",
      href: `${catalogueUrl}/fabrics/woven-fabrics/`,
      ar: { label: "الأقمشة المنسوجة" },
    },
    {
      label: "Velvet fabrics",
      href: `${catalogueUrl}/fabrics/velvet-fabrics/`,
      ar: { label: "أقمشة المخمل" },
    },
    {
      label: "Faux leather fabrics",
      href: `${catalogueUrl}/fabrics/faux-leather-fabrics/`,
      ar: { label: "أقمشة الجلد الصناعي" },
    },
    {
      label: "Drapery fabrics",
      href: `${catalogueUrl}/fabrics/drapery-fabrics/`,
      ar: { label: "أقمشة الستائر" },
    },
    {
      label: "Outdoor fabrics",
      href: `${catalogueUrl}/fabrics/outdoor-fabrics/`,
      ar: { label: "الأقمشة الخارجية" },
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
      question: "What is the DK Selection?",
      answer:
        "A collection of upholstery and curtain fabrics in the BigTree catalogue: woven, velvet, chenille, bouclé, jacquard and faux leather upholstery fabrics, sheers, dimout and blackout curtain fabrics, and outdoor fabrics.",
    },
    {
      question: "Are DK Selection fabrics flame retardant?",
      answer:
        "Many are, including the Trevira CS and FR polyester lines, but not all. Each product page shows whether the fabric is listed as flame retardant, and some name the test standard. Ask BigTree for the test certificates your project or local authority requires before you specify.",
    },
    {
      question: "How hard-wearing are DK Selection upholstery fabrics?",
      answer:
        "It depends on the line. Some product pages list a Martindale rub count, such as 45,000 cycles for Scot velvet and 50,000 cycles for Underground. Check the product page for each fabric you shortlist.",
    },
    {
      question: "Does the DK Selection include curtain fabrics?",
      answer:
        "Yes. It includes sheers and translucent fabrics, plain and patterned curtain fabrics, dimout and blackout fabrics, and linings. Some sheers are made in a height of about 300 cm.",
    },
    {
      question: "Where can I see every DK Selection fabric?",
      answer:
        "This page shows a sample. Every DK Selection fabric is in the BigTree catalogue on bigtree-group.com. Products are named by colour within each fabric line, such as Scot Caribbean 34: note the line and colour for your enquiry.",
    },
    {
      question: "How do I get a price?",
      answer:
        "Prices are confirmed per project in a quotation: send the fabric lines and colours, the quantity and the project location by WhatsApp or through the contact form.",
    },
  ],
  ar: {
    title: "DK Selection: أقمشة تنجيد وستائر",
    description:
      "نماذج من أقمشة المخمل والبوكليه والجلد الصناعي والستائر الشفافة والأقمشة الخارجية ضمن DK Selection، لمشاريع الفنادق والمكاتب والمنازل في الإمارات والخليج.",
    summary:
      "أقمشة تنجيد من المخمل والمنسوج والبوكليه والشنيل والجاكار والجلد الصناعي، وستائر شفافة وأقمشة تعتيم جزئي وكامل، وأقمشة خارجية.",
    categories: "أقمشة التنجيد والستائر",
    headline: "DK Selection: أقمشة تنجيد وستائر",
    intro:
      "أقمشة تنجيد من المخمل والمنسوج والبوكليه والشنيل والجاكار والجلد الصناعي، وستائر شفافة وأقمشة تعتيم جزئي وكامل، وأقمشة خارجية من كتالوج BigTree، للمساحات الداخلية في الفنادق والمكاتب والمنازل.",
    heroAlt: "غرفة معيشة بستائر شفافة بنقشة الحصى وكنبة زاوية بلون رمادي بني وطاولة قهوة داكنة",
    facts: [
      {
        title: "أنواع المنتجات",
        body: "أقمشة تنجيد منسوجة ومخمل وشنيل وبوكليه وجاكار وميلانج ومحبوكة، وجلد صناعي، وأقمشة ستائر من الشفافة إلى التعتيم الجزئي والكامل",
      },
      {
        title: "التركيب",
        body: "البوليستر في الغالب، مع القطن والأكريليك والفسكوز والكتان والصوف والحرير والبولي أميد. وبعض الخطوط مصنوعة من Trevira CS أو بوليستر FR، وبعضها من ألياف معاد تدويرها.",
      },
      {
        title: "الأداء",
        body: "تُدرج صفحات المنتجات خصائص مثل ثبات الألوان والمتانة ومقاومة انزلاق الدرزات، ولبعض الخطوط عدد دورات Martindale وشهادة OEKO-TEX Standard 100.",
      },
      {
        title: "الأداء أمام الحريق",
        body: "يُدرج الكتالوج كثيرًا من الأقمشة كمقاومة للهب، ومنها خطوط Trevira CS والبوليستر FR. وتذكر بعض صفحات المنتجات معيار الاختبار، وللبقية اطلب الشهادات من BigTree.",
      },
      {
        title: "المشاريع",
        body: "المساحات الداخلية التجارية والفندقية والمكتبية والسكنية. وتُدرج بعض الخطوط أيضًا لمنشآت الرعاية الصحية والاستخدام الداخلي في السفن والطائرات أو للاستخدام الخارجي.",
      },
    ],
    types: [
      {
        title: "أقمشة التنجيد المنسوجة",
        body: "أقمشة منسوجة سادة ومنقوشة للكنب والكراسي والوسائد، من الأقمشة السادة ذات الملمس إلى نقشات houndstooth والنقشات الهندسية، ومنها خطوط من Trevira CS.",
      },
      {
        title: "المخمل والشنيل",
        body: "أقمشة مخمل وأقمشة شنيل ناعمة للتنجيد والاستخدامات الزخرفية.",
      },
      {
        title: "البوكليه والميلانج",
        body: "أقمشة بوكليه بوبر حلقي تناسب قطع الأثاث ذات الأشكال الدائرية والعضوية، وأقمشة ميلانج بمظهر متعدد الألوان.",
      },
      {
        title: "الجلد الصناعي",
        body: "أقمشة جلد صناعي وأقمشة بمظهر الجلد، منها أنواع مطلية بالبولي يوريثان وPVC.",
      },
      {
        title: "أقمشة الستائر",
        body: "أقمشة شفافة وشبه شفافة، وأقمشة ستائر سادة ومنقوشة، وأقمشة تعتيم جزئي وكامل، وبطانات.",
      },
      {
        title: "الأقمشة الخارجية",
        body: "أقمشة مُدرجة للاستخدام الخارجي ومقاومة العوامل الجوية، مثل جاكار Grado، لتنجيد الأثاث الخارجي والوسائد والمظلات.",
      },
    ],
    faq: [
      {
        question: "ما هي مجموعة DK Selection؟",
        answer:
          "مجموعة من أقمشة التنجيد والستائر في كتالوج BigTree: أقمشة تنجيد منسوجة ومخمل وشنيل وبوكليه وجاكار وجلد صناعي، وستائر شفافة وأقمشة تعتيم جزئي وكامل، وأقمشة خارجية.",
      },
      {
        question: "هل أقمشة DK Selection مقاومة للهب؟",
        answer:
          "كثير منها كذلك، ومنها خطوط Trevira CS والبوليستر FR، ولكن ليس جميعها. وتوضح صفحة كل منتج ما إذا كان القماش مُدرجًا كمقاوم للهب، ويذكر بعضها معيار الاختبار. اطلب من BigTree شهادات الاختبار التي يتطلبها مشروعك أو الجهة المختصة قبل اعتماد القماش.",
      },
      {
        question: "ما مدى تحمّل أقمشة التنجيد في DK Selection؟",
        answer:
          "يختلف ذلك حسب الخط. وتُدرج بعض صفحات المنتجات عدد دورات Martindale، مثل 45,000 دورة لمخمل Scot و50,000 دورة لقماش Underground. راجع صفحة كل قماش تضعه في قائمتك المختصرة.",
      },
      {
        question: "هل تضم DK Selection أقمشة ستائر؟",
        answer:
          "نعم. تضم أقمشة شفافة وشبه شفافة، وأقمشة ستائر سادة ومنقوشة، وأقمشة تعتيم جزئي وكامل، وبطانات. وتُصنع بعض الأقمشة الشفافة بارتفاع يقارب 300 سم.",
      },
      {
        question: "أين أجد جميع أقمشة DK Selection؟",
        answer:
          "تعرض هذه الصفحة نماذج فقط. وتجد جميع أقمشة DK Selection في كتالوج BigTree على bigtree-group.com. وتُسمّى المنتجات باللون ضمن كل خط، مثل Scot Caribbean 34، فدوّن الخط واللون لإرفاقهما بطلبك.",
      },
      {
        question: "كيف أحصل على السعر؟",
        answer:
          "تُحدَّد الأسعار لكل مشروع في عرض سعر: أرسل خطوط الأقمشة وألوانها والكمية وموقع المشروع عبر واتساب أو نموذج التواصل.",
      },
    ],
  },
};
