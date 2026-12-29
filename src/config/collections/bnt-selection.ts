import { catalogueUrl } from "@/config/catalogue";
import { site } from "@/config/site";
import type { Collection } from "./index";

const product = (slug: string) => `${site.groupWebsite}/product/${slug}/`;

const allProducts = `${site.groupWebsite}/selection/bnt-selection/`;

/**
 * BNT Selection: concrete wall tiles, wall panels and decor. Every fact comes
 * from the collection's products in the BigTree catalogue (bigtree-group.com,
 * selection "bnt-selection"), December 2026: types, colours, composition,
 * sizes and project features are the products' structured attributes. The
 * tiles have no product description, and the decor shares a generic one, so
 * nothing here is quoted from descriptions. No fire or outdoor claims: the
 * catalogue lists every product for indoor use only.
 */
export const bntSelection: Collection = {
  key: "bnt-selection",
  name: "BNT Selection",
  path: "/collections/bnt-selection/",
  title: "BNT Selection: 3D Concrete Wall Panels & Decor",
  description:
    "Sample 3D concrete wall tiles, recycled-content wall panels and concrete decor from the BNT Selection, for hotel, office and home interiors in the UAE and GCC.",
  summary:
    "3D concrete wall tiles, large concrete wall panels, many with recycled or leftover content, and concrete planters, candle holders, tableware and accessories.",
  categories: "Concrete wall tiles, wall panels and decor",
  headline: "BNT Selection: 3D concrete wall panels, tiles and decor",
  intro:
    "3D concrete wall tiles, large concrete wall panels, many with recycled or leftover content, and concrete planters, candle holders, tableware and accessories from the BigTree catalogue, for hotel, office and residential interiors.",
  heroAlt:
    "White wall of hexagonal concrete tiles with raised and lined patterns, and a black chair casting a shadow",
  facts: [
    {
      title: "Product types",
      body: "3D concrete wall tiles, large concrete wall panels, and concrete decor: planters, candle holders, tableware, storage boxes, bath and desk accessories",
    },
    {
      title: "Composition",
      body: "Almost every product is concrete. Many also list recycled or leftover content, such as demolition leftover concrete, ceramic waste, leftover stone, recycled tile and brick, shell and construction debris.",
    },
    {
      title: "Sizes",
      body: "Wall panels measure 1200 × 600 mm and are 15 to 20 mm thick. 3D tiles measure 242 × 280 mm or 298 × 298 mm and are 12 to 37 mm thick.",
    },
    {
      title: "Colours",
      body: "Mostly grey, with white, pink, black, blue, green, orange, beige and brown options in some lines.",
    },
    {
      title: "Projects",
      body: "Listed for indoor use in contract, hospitality, workplace and residential interiors.",
    },
  ],
  types: [
    {
      title: "3D wall tiles",
      body: "Concrete tiles with faceted, wave and patterned relief surfaces, such as the San, Six, Ling, Ao, Shadow and Wave lines, for textured feature walls.",
    },
    {
      title: "Concrete wall panels",
      body: "Large 1200 × 600 mm panels with relief shapes and patterns, such as O, Diamond, Line, Zuan, Sui and the Brick lines.",
    },
    {
      title: "Panels with stone and ceramic chips",
      body: "Xian panels made with leftover stone and Su panels made with ceramic waste, with visible chips across the surface, in several colours.",
    },
    {
      title: "Planters and vases",
      body: "Concrete plant pots and planters in several sizes, and a vase.",
    },
    {
      title: "Candle holders and tableware",
      body: "Concrete candle holders, plates, trays and coasters.",
    },
    {
      title: "Bath and desk accessories",
      body: "A soap dispenser, toothpaste and cotton swab holders, a tissue box, a toilet brush and a scale, plus storage boxes, pen stands, bookends, hangers, magnets, wall mantles and wireless chargers.",
    },
  ],
  samples: [
    {
      key: "san",
      title: "San L Grey",
      items: "3D concrete wall tile with a faceted surface, 242 × 280 mm and 37 mm thick",
      href: product("san-l-3"),
      alt: "Wall of grey hexagonal concrete tiles with deep faceted surfaces",
      ar: {
        title: "San L Grey",
        items:
          "بلاطة جدار ثلاثية الأبعاد من الخرسانة بسطح متعدد الأوجه، بمقاس 242 × 280 مم وسماكة 37 مم",
        alt: "جدار من بلاط خرساني رمادي سداسي الشكل بأسطح عميقة متعددة الأوجه",
      },
    },
    {
      key: "wave",
      title: "Wave Grey",
      items: "Concrete wall tile with a wave relief, 298 × 298 mm and 12 mm thick",
      href: product("wave-3"),
      alt: "Dark grey square concrete tile with a soft rippled surface",
      ar: {
        title: "Wave Grey",
        items: "بلاطة جدار من الخرسانة بنقش بارز على شكل موجات، بمقاس 298 × 298 مم وسماكة 12 مم",
        alt: "بلاطة خرسانية مربعة رمادية داكنة بسطح متموّج ناعم",
      },
    },
    {
      key: "xian",
      title: "Xian Grey",
      items: "Concrete wall panel made with leftover stone, 1200 × 600 mm and 20 mm thick",
      href: product("xian-2"),
      alt: "Pale concrete surface flecked with black and grey stone chips",
      ar: {
        title: "Xian Grey",
        items: "لوح جدار من الخرسانة مصنوع مع بقايا الحجر، بمقاس 1200 × 600 مم وسماكة 20 مم",
        alt: "سطح خرساني فاتح تتخلله رقائق حجرية سوداء ورمادية",
      },
    },
    {
      key: "o",
      title: "O Pink",
      items:
        "Concrete wall panel made with ceramic waste slag, with a raised oval outline, 1200 × 600 mm and 16 mm thick",
      href: product("o-4"),
      alt: "Blush pink concrete wall panels, each with a raised oval outline",
      ar: {
        title: "O Pink",
        items:
          "لوح جدار من الخرسانة مصنوع مع خبث مخلفات السيراميك، بإطار بيضاوي بارز، بمقاس 1200 × 600 مم وسماكة 16 مم",
        alt: "ألواح جدار خرسانية بلون وردي فاتح، يحمل كل منها إطارًا بيضاويًا بارزًا",
      },
    },
    {
      key: "candle",
      title: "Candle Holder 11 White",
      items: "Concrete candle holder made with ceramic waste sand, 140 mm across and 36 mm high",
      href: product("cloud-candle-holder-white3"),
      alt: "White stepped concrete candle holders on a dark surface, one holding a lit tealight",
      ar: {
        title: "Candle Holder 11 White",
        items: "حامل شموع من الخرسانة مصنوع مع رمل مخلفات السيراميك، بقطر 140 مم وارتفاع 36 مم",
        alt: "حاملات شموع خرسانية بيضاء متدرجة على سطح داكن، وفي أحدها شمعة صغيرة مضاءة",
      },
    },
    {
      key: "pot",
      title: "Plant Pot 320 Grey",
      items:
        "Concrete plant pot made with demolition leftover concrete, 320 mm across and 332 mm high",
      href: product("yuan-plant-pot-h332-cement-grey4"),
      alt: "Grey cylindrical concrete plant pots in several sizes with a round tray, against a dark wall",
      ar: {
        title: "Plant Pot 320 Grey",
        items: "أصيص نباتات من الخرسانة مصنوع مع بقايا خرسانة الهدم، بقطر 320 مم وارتفاع 332 مم",
        alt: "أصص نباتات خرسانية رمادية أسطوانية بأحجام مختلفة مع صينية دائرية أمام جدار داكن",
      },
    },
  ],
  catalogueHref: allProducts,
  more: [
    {
      label: "All BNT Selection products",
      href: allProducts,
      ar: { label: "جميع منتجات BNT Selection" },
    },
    {
      label: "Wall cladding",
      href: `${catalogueUrl}/wallcoverings/wall-cladding/`,
      ar: { label: "تكسيات الجدران" },
    },
    {
      label: "Decoratives",
      href: `${catalogueUrl}/objects/decoratives/`,
      ar: { label: "قطع الديكور" },
    },
    {
      label: "Planters",
      href: `${catalogueUrl}/objects/decoratives/planters/`,
      ar: { label: "أصص النباتات" },
    },
    {
      label: "Bed and bath",
      href: `${catalogueUrl}/objects/bed-and-baths/`,
      ar: { label: "مستلزمات غرف النوم والحمّامات" },
    },
  ],
  related: [
    {
      label: "Materials",
      href: "/materials/",
      ar: { label: "الخامات" },
    },
    {
      label: "Hotel furniture",
      href: "/commercial-furniture/hotel-furniture-uae/",
      ar: { label: "أثاث الفنادق" },
    },
    {
      label: "Restaurant furniture",
      href: "/commercial-furniture/restaurant-seating-uae/",
      ar: { label: "أثاث المطاعم" },
    },
    {
      label: "Office furniture",
      href: "/commercial-furniture/office-furniture-uae/",
      ar: { label: "أثاث المكاتب" },
    },
  ],
  faq: [
    {
      question: "What is the BNT Selection?",
      answer:
        "A collection of concrete products in the BigTree catalogue: 3D wall tiles, large wall panels, and decor such as planters, candle holders, tableware, storage boxes and bath and desk accessories.",
    },
    {
      question: "What are BNT Selection products made of?",
      answer:
        "Almost all are concrete. Many product pages also list recycled or leftover content, such as demolition leftover concrete, ceramic waste, leftover stone, recycled tile and brick, shell or construction debris. Check the composition on each product page.",
    },
    {
      question: "What sizes are the wall tiles and panels?",
      answer:
        "The large wall panels measure 1200 × 600 mm and are 15 to 20 mm thick. The 3D tiles measure 242 × 280 mm or 298 × 298 mm and are 12 to 37 mm thick, depending on the line.",
    },
    {
      question: "Can BNT Selection products be used outdoors?",
      answer:
        "The catalogue lists them for indoor use in contract, hospitality, workplace and residential interiors. Ask BigTree before you plan an outdoor or wet-area installation, and for any test certificates your project requires.",
    },
    {
      question: "Where can I see every BNT Selection product?",
      answer:
        "This page shows a sample. Every BNT Selection product is in the BigTree catalogue on bigtree-group.com. Many tiles and panels come in several colours: note the product name and colour for your enquiry.",
    },
    {
      question: "How do I get a price?",
      answer:
        "Prices are confirmed per project in a quotation: send the products and colours, the quantity or wall area and the project location by WhatsApp or through the contact form.",
    },
  ],
  ar: {
    title: "BNT Selection: ألواح جدران 3D وديكور خرساني",
    description:
      "نماذج من بلاط الجدران الخرساني ثلاثي الأبعاد وألواح الجدران بمحتوى معاد تدويره وديكور خرساني ضمن BNT Selection، للفنادق والمكاتب والمنازل في الإمارات والخليج.",
    summary:
      "بلاط جدران خرساني ثلاثي الأبعاد، وألواح جدران خرسانية كبيرة يحتوي كثير منها على مواد معاد تدويرها أو بقايا مواد، وأصص نباتات وحاملات شموع وأدوات مائدة وإكسسوارات من الخرسانة.",
    categories: "بلاط وألواح جدران وديكور من الخرسانة",
    headline: "BNT Selection: ألواح جدران 3D وبلاط وديكور خرساني",
    intro:
      "بلاط جدران خرساني ثلاثي الأبعاد، وألواح جدران خرسانية كبيرة يحتوي كثير منها على مواد معاد تدويرها أو بقايا مواد، وأصص نباتات وحاملات شموع وأدوات مائدة وإكسسوارات من الخرسانة من كتالوج BigTree، للمساحات الداخلية في الفنادق والمكاتب والمنازل.",
    heroAlt: "جدار أبيض من بلاط خرساني سداسي الشكل بنقوش بارزة ومخططة، وكرسي أسود يلقي ظله",
    facts: [
      {
        title: "أنواع المنتجات",
        body: "بلاط جدران خرساني ثلاثي الأبعاد، وألواح جدران خرسانية كبيرة، وقطع ديكور خرسانية: أصص نباتات وحاملات شموع وأدوات مائدة وصناديق تخزين وإكسسوارات للحمّام والمكتب",
      },
      {
        title: "التركيب",
        body: "جميع المنتجات تقريبًا من الخرسانة. ويُدرج كثير منها أيضًا مواد معاد تدويرها أو بقايا مواد، مثل بقايا خرسانة الهدم ومخلفات السيراميك وبقايا الحجر والبلاط والطوب المعاد تدويره والأصداف ومخلفات البناء.",
      },
      {
        title: "المقاسات",
        body: "مقاس ألواح الجدران 1200 × 600 مم بسماكة من 15 إلى 20 مم. ومقاس البلاط ثلاثي الأبعاد 242 × 280 مم أو 298 × 298 مم بسماكة من 12 إلى 37 مم.",
      },
      {
        title: "الألوان",
        body: "الرمادي في الغالب، مع خيارات بالأبيض والوردي والأسود والأزرق والأخضر والبرتقالي والبيج والبني في بعض الخطوط.",
      },
      {
        title: "المشاريع",
        body: "مُدرجة للاستخدام الداخلي في المساحات التجارية والفندقية والمكتبية والسكنية.",
      },
    ],
    types: [
      {
        title: "بلاط الجدران ثلاثي الأبعاد",
        body: "بلاط خرساني بأسطح بارزة متعددة الأوجه أو متموّجة أو منقوشة، مثل خطوط San وSix وLing وAo وShadow وWave، لجدران مميزة ذات ملمس.",
      },
      {
        title: "ألواح الجدران الخرسانية",
        body: "ألواح كبيرة بمقاس 1200 × 600 مم بأشكال ونقوش بارزة، مثل O وDiamond وLine وZuan وSui وخطوط Brick.",
      },
      {
        title: "ألواح برقائق الحجر والسيراميك",
        body: "ألواح Xian المصنوعة مع بقايا الحجر وألواح Su المصنوعة مع مخلفات السيراميك، تظهر الرقائق على سطحها، بعدة ألوان.",
      },
      {
        title: "أصص النباتات والمزهريات",
        body: "أصص نباتات وأحواض زراعة من الخرسانة بعدة أحجام، ومزهرية.",
      },
      {
        title: "حاملات الشموع وأدوات المائدة",
        body: "حاملات شموع وأطباق وصوانٍ وقواعد أكواب من الخرسانة.",
      },
      {
        title: "إكسسوارات الحمّام والمكتب",
        body: "موزّع صابون وحاملات معجون أسنان وأعواد قطن وعلبة مناديل وفرشاة مرحاض وميزان، إضافة إلى صناديق تخزين وحاملات أقلام ومساند كتب وعلّاقات ومغناطيسات ورفوف جدارية وشواحن لاسلكية.",
      },
    ],
    faq: [
      {
        question: "ما هي مجموعة BNT Selection؟",
        answer:
          "مجموعة من المنتجات الخرسانية في كتالوج BigTree: بلاط جدران ثلاثي الأبعاد، وألواح جدران كبيرة، وقطع ديكور مثل أصص النباتات وحاملات الشموع وأدوات المائدة وصناديق التخزين وإكسسوارات الحمّام والمكتب.",
      },
      {
        question: "مِمَّ تُصنع منتجات BNT Selection؟",
        answer:
          "جميعها تقريبًا من الخرسانة. وتُدرج صفحات كثير من المنتجات أيضًا مواد معاد تدويرها أو بقايا مواد، مثل بقايا خرسانة الهدم ومخلفات السيراميك وبقايا الحجر والبلاط والطوب المعاد تدويره والأصداف أو مخلفات البناء. راجع التركيب في صفحة كل منتج.",
      },
      {
        question: "ما مقاسات بلاط وألواح الجدران؟",
        answer:
          "مقاس ألواح الجدران الكبيرة 1200 × 600 مم بسماكة من 15 إلى 20 مم. ومقاس البلاط ثلاثي الأبعاد 242 × 280 مم أو 298 × 298 مم بسماكة من 12 إلى 37 مم حسب الخط.",
      },
      {
        question: "هل يمكن استخدام منتجات BNT Selection في الأماكن الخارجية؟",
        answer:
          "يُدرجها الكتالوج للاستخدام الداخلي في المساحات التجارية والفندقية والمكتبية والسكنية. استشر BigTree قبل التخطيط لتركيبها في مكان خارجي أو منطقة رطبة، واطلب منها أي شهادات اختبار يتطلبها مشروعك.",
      },
      {
        question: "أين أجد جميع منتجات BNT Selection؟",
        answer:
          "تعرض هذه الصفحة نماذج فقط. وتجد جميع منتجات BNT Selection في كتالوج BigTree على bigtree-group.com. ويتوفر كثير من البلاط والألواح بعدة ألوان، فدوّن اسم المنتج ولونه لإرفاقهما بطلبك.",
      },
      {
        question: "كيف أحصل على السعر؟",
        answer:
          "تُحدَّد الأسعار لكل مشروع في عرض سعر: أرسل المنتجات وألوانها والكمية أو مساحة الجدار وموقع المشروع عبر واتساب أو نموذج التواصل.",
      },
    ],
  },
};
