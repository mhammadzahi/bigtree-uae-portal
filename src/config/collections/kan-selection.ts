import { catalogueUrl } from "@/config/catalogue";
import { site } from "@/config/site";
import type { Collection } from "./index";

const product = (slug: string) => `${site.groupWebsite}/product/${slug}/`;

const allProducts = `${site.groupWebsite}/selection/kan-selection/`;

/**
 * KAN Selection: woven jacquard textile wallcoverings. Every fact comes from
 * the collection's products in the BigTree catalogue (bigtree-group.com,
 * selection "kan-selection"), December 2026: 390 products in about 60
 * designs, all in the "Wallcoverings > Textiles" category. Products are named
 * by colourway code, so sample titles put the design first (the design is
 * the product's child "collection" term). Type, composition and features are
 * structured attributes. The catalogue lists no width, backing or
 * installation method, so the page sends those questions to BigTree. The
 * "Weather Resistance" feature is left out because every product is also
 * listed as indoor only.
 */
export const kanSelection: Collection = {
  key: "kan-selection",
  name: "KAN Selection",
  path: "/collections/kan-selection/",
  title: "KAN Selection: Fabric Wallpaper, Dubai & UAE",
  description:
    "Sample woven fabric wallcoverings from the KAN Selection, from printed murals to textured plains, listed as flame retardant, for UAE hotel and office walls.",
  summary:
    "Woven jacquard textile wallcoverings, digitally printed or yarn dyed, from murals, florals and 3D-effect geometrics to classic patterns, textures and plains, listed as flame retardant.",
  categories: "Textile wallcoverings",
  headline: "KAN Selection: fabric wallpaper and woven wallcoverings",
  intro:
    "Woven jacquard textile wallcoverings from the BigTree catalogue, digitally printed or yarn dyed, from murals, florals and 3D-effect geometrics to classic patterns, textures and plains, listed as flame retardant for hotel, office and residential interiors.",
  heroAlt:
    "Sofa in front of a wall covered in an olive fabric wallcovering with white cranes, lotus flowers and leaves",
  facts: [
    {
      title: "Product types",
      body: "Jacquard woven textile wallcoverings, either digitally printed or yarn dyed",
    },
    {
      title: "Designs",
      body: "About 60 designs, from printed murals, florals and geometrics to woven textures, checks and plains. Most come in several colourways.",
    },
    {
      title: "Composition",
      body: "Listed as polyester (PES)",
    },
    {
      title: "Performance",
      body: "Every product is listed as flame retardant, colour fast and durable. Ask BigTree for the test documents your project needs.",
    },
    {
      title: "Use and projects",
      body: "Listed for indoor use in contract, hospitality, workplace and residential projects",
    },
  ],
  types: [
    {
      title: "Murals and dreamscapes",
      body: "Digitally printed scenes and watercolour effects, such as Wonderland, Full Moon, Fairy Land, Dreamland, Night Sky and Aquarelle.",
    },
    {
      title: "Florals and tropical",
      body: "Leaves, flowers and birds, such as Crane, Kolibri, Winter Garden and Green House, and large-scale rainforest designs: Orchidee, Jungle, Ficus and Rainfall.",
    },
    {
      title: "Line art",
      body: "Fine line drawings of nature, such as Monstera, Roses, Stork, Leaves, Whales and Wind Chime.",
    },
    {
      title: "Geometric and 3D effect",
      body: "Printed geometrics and sculpted, three-dimensional effects, such as Waves, Peaks, Mirror Palace, Circuit, Galileo and Excelsior.",
    },
    {
      title: "Classic patterns",
      body: "Yarn-dyed designs with trellis, damask, scroll and stone patterns, such as Botticelli, Raphael, Leonardo and Marble.",
    },
    {
      title: "Textures and plains",
      body: "Yarn-dyed textures, checks, stripes and plains in earthy tones, such as Renard, Tiger, Pekania, Rhino, Yak, Fox and Caribou.",
    },
  ],
  samples: [
    {
      key: "orchidee",
      title: "Orchidee Expressive",
      items: "Digitally printed jacquard wallcovering with large-scale orchids",
      href: product("expressive-7"),
      alt: "Bedroom wall covered in a dark fabric wallcovering with large pink orchids, beside a bed and a small side table",
      ar: {
        title: "Orchidee Expressive",
        items: "غطاء جدران جاكار بطباعة رقمية مع زهور أوركيد كبيرة",
        alt: "جدار غرفة نوم مكسو بغطاء جدران قماشي داكن بزهور أوركيد وردية كبيرة، بجانب سرير وطاولة جانبية صغيرة",
      },
    },
    {
      key: "galileo",
      title: "Galileo C1v6",
      items: "Digitally printed jacquard wallcovering with a sculpted 3D effect",
      href: product("c1v6-8"),
      alt: "Pale mint wallcovering printed with repeating sculpted, three-dimensional curves",
      ar: {
        title: "Galileo C1v6",
        items: "غطاء جدران جاكار بطباعة رقمية بتأثير منحوت ثلاثي الأبعاد",
        alt: "غطاء جدران بلون النعناع الفاتح مطبوع بمنحنيات منحوتة ثلاثية الأبعاد متكررة",
      },
    },
    {
      key: "monstera",
      title: "Monstera C1v5",
      items: "Digitally printed jacquard wallcovering with line-drawn monstera leaves",
      href: product("c1v5-25"),
      alt: "Black wallcovering with gold line drawings of monstera leaves",
      ar: {
        title: "Monstera C1v5",
        items: "غطاء جدران جاكار بطباعة رقمية مع أوراق مونستيرا مرسومة بالخطوط",
        alt: "غطاء جدران أسود برسومات خطية ذهبية لأوراق المونستيرا",
      },
    },
    {
      key: "botticelli",
      title: "Botticelli Med-249",
      items: "Yarn-dyed jacquard wallcovering with a classic trellis pattern",
      href: product("med-249-4"),
      alt: "Close-up of an off-white woven wallcovering with a taupe diamond trellis and small floral motifs",
      ar: {
        title: "Botticelli Med-249",
        items: "غطاء جدران جاكار مصبوغ الخيوط بنقشة شبكية كلاسيكية",
        alt: "لقطة قريبة لغطاء جدران منسوج بلون أبيض مائل للرمادي بشبكة معينات رمادية بنية وزخارف زهرية صغيرة",
      },
    },
    {
      key: "pekania",
      title: "Pekania Nomad",
      items: "Yarn-dyed jacquard wallcovering with a woven block check",
      href: product("nomad-4"),
      alt: "Close-up of a brown woven wallcovering with a textured block check",
      ar: {
        title: "Pekania Nomad",
        items: "غطاء جدران جاكار مصبوغ الخيوط بنقشة مربعات منسوجة",
        alt: "لقطة قريبة لغطاء جدران منسوج بني بنقشة مربعات بارزة الملمس",
      },
    },
    {
      key: "yak",
      title: "Yak Tobacco",
      items: "Yarn-dyed jacquard wallcovering with textured vertical stripes",
      href: product("tobacco-2"),
      alt: "Close-up of a beige woven wallcovering with dark, irregular vertical stripes",
      ar: {
        title: "Yak Tobacco",
        items: "غطاء جدران جاكار مصبوغ الخيوط بخطوط عمودية بارزة الملمس",
        alt: "لقطة قريبة لغطاء جدران منسوج بيج بخطوط عمودية داكنة غير منتظمة",
      },
    },
  ],
  catalogueHref: allProducts,
  more: [
    {
      label: "All KAN Selection products",
      href: allProducts,
      ar: { label: "جميع منتجات KAN Selection" },
    },
    {
      label: "Textile wallcoverings",
      href: `${catalogueUrl}/wallcoverings/textiles/`,
      ar: { label: "أغطية الجدران من القماش" },
    },
    {
      label: "Wallcoverings",
      href: `${catalogueUrl}/wallcoverings/`,
      ar: { label: "أغطية الجدران" },
    },
  ],
  related: [
    {
      label: "BNT Selection: 3D concrete wall panels and decor",
      href: "/collections/bnt-selection/",
      ar: { label: "BNT Selection: ألواح جدران 3D وديكور خرساني" },
    },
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
      question: "What is the KAN Selection?",
      answer:
        "A collection of woven jacquard textile wallcoverings in the BigTree catalogue, digitally printed or yarn dyed, from murals, florals and 3D-effect geometrics to classic patterns, textures and plains.",
    },
    {
      question: "Is the KAN Selection wallpaper?",
      answer:
        "It is often called fabric wallpaper. The catalogue lists KAN products as textile wallcoverings: woven fabrics for walls, used where a patterned or textured wallpaper might otherwise go. Ask BigTree about the width, backing and installation method for your walls.",
    },
    {
      question: "Are KAN Selection wallcoverings flame retardant?",
      answer:
        "Every KAN product is listed as flame retardant in the catalogue. The listing does not name a standard, so ask BigTree for the test documents your project's fire consultant or authority needs.",
    },
    {
      question: "What are KAN Selection wallcoverings made of?",
      answer:
        "The catalogue lists them as polyester (PES), woven as jacquard and either digitally printed or yarn dyed. They are listed for indoor use.",
    },
    {
      question: "Where can I see every KAN Selection design?",
      answer:
        "This page shows a sample. Every KAN Selection wallcovering is in the BigTree catalogue on bigtree-group.com. Products are named by colourway within each design, such as Monstera C1v5: note the design and colourway for your enquiry.",
    },
    {
      question: "How do I get a price?",
      answer:
        "Prices are confirmed per project in a quotation: send the designs, colourways, wall areas and project location by WhatsApp or through the contact form.",
    },
  ],
  ar: {
    title: "KAN Selection: ورق جدران قماشي في الإمارات",
    description:
      "نماذج من أغطية الجدران القماشية المنسوجة ضمن KAN Selection، من الجداريات المطبوعة إلى الخامات السادة، مُدرجة كمقاومة للهب، لجدران الفنادق والمكاتب في الإمارات.",
    summary:
      "أغطية جدران قماشية من الجاكار المنسوج، بطباعة رقمية أو مصبوغة الخيوط، من الجداريات والزهور والأشكال الهندسية ثلاثية الأبعاد إلى النقشات الكلاسيكية والخامات البارزة والسادة، مُدرجة كمقاومة للهب.",
    categories: "أغطية الجدران من القماش",
    headline: "KAN Selection: ورق جدران قماشي وأغطية جدران منسوجة",
    intro:
      "أغطية جدران قماشية من الجاكار المنسوج من كتالوج BigTree، بطباعة رقمية أو مصبوغة الخيوط، من الجداريات والزهور والأشكال الهندسية ثلاثية الأبعاد إلى النقشات الكلاسيكية والخامات البارزة والسادة، مُدرجة كمقاومة للهب للتصاميم الداخلية في الفنادق والمكاتب والمنازل.",
    heroAlt:
      "كنبة أمام جدار مكسو بغطاء جدران قماشي زيتوني اللون بطيور كركي بيضاء وزهور لوتس وأوراق",
    facts: [
      {
        title: "أنواع المنتجات",
        body: "أغطية جدران قماشية من الجاكار المنسوج، بطباعة رقمية أو مصبوغة الخيوط",
      },
      {
        title: "التصاميم",
        body: "نحو 60 تصميمًا، من الجداريات والزهور والأشكال الهندسية المطبوعة إلى الخامات والمربعات والسادة المنسوجة. ويتوفر معظمها بعدة ألوان.",
      },
      {
        title: "التركيب",
        body: "مُدرجة من البوليستر (PES)",
      },
      {
        title: "الأداء",
        body: "يُدرج الكتالوج جميع المنتجات كمقاومة للهب وثابتة الألوان ومتينة. اطلب من BigTree وثائق الاختبار التي يحتاجها مشروعك.",
      },
      {
        title: "الاستخدام والمشاريع",
        body: "مُدرجة للاستخدام الداخلي في المشاريع التجارية والفندقية وبيئات العمل والمشاريع السكنية",
      },
    ],
    types: [
      {
        title: "جداريات ومشاهد حالمة",
        body: "مشاهد بطباعة رقمية وتأثيرات الألوان المائية، مثل Wonderland وFull Moon وFairy Land وDreamland وNight Sky وAquarelle.",
      },
      {
        title: "زهور ونباتات استوائية",
        body: "أوراق وزهور وطيور، مثل Crane وKolibri وWinter Garden وGreen House، وتصاميم الغابات المطيرة الكبيرة: Orchidee وJungle وFicus وRainfall.",
      },
      {
        title: "رسوم خطية",
        body: "رسوم خطية دقيقة من الطبيعة، مثل Monstera وRoses وStork وLeaves وWhales وWind Chime.",
      },
      {
        title: "هندسي وثلاثي الأبعاد",
        body: "أشكال هندسية مطبوعة وتأثيرات منحوتة ثلاثية الأبعاد، مثل Waves وPeaks وMirror Palace وCircuit وGalileo وExcelsior.",
      },
      {
        title: "نقشات كلاسيكية",
        body: "تصاميم مصبوغة الخيوط بنقشات شبكية ودمشقية وملتفة وبمظهر الحجر، مثل Botticelli وRaphael وLeonardo وMarble.",
      },
      {
        title: "خامات بارزة وسادة",
        body: "خامات بارزة ومربعات وخطوط وألوان سادة مصبوغة الخيوط بدرجات ترابية، مثل Renard وTiger وPekania وRhino وYak وFox وCaribou.",
      },
    ],
    faq: [
      {
        question: "ما هي مجموعة KAN Selection؟",
        answer:
          "مجموعة من أغطية الجدران القماشية من الجاكار المنسوج في كتالوج BigTree، بطباعة رقمية أو مصبوغة الخيوط، من الجداريات والزهور والأشكال الهندسية ثلاثية الأبعاد إلى النقشات الكلاسيكية والخامات البارزة والسادة.",
      },
      {
        question: "هل KAN Selection ورق جدران؟",
        answer:
          "يُسمّى غالبًا ورق جدران قماشي. ويُدرج الكتالوج منتجات KAN كأغطية جدران قماشية: أقمشة منسوجة للجدران تُستخدم حيث قد يُستخدم ورق جدران منقوش أو بارز الملمس. اسأل BigTree عن العرض والبطانة وطريقة التركيب المناسبة لجدرانك.",
      },
      {
        question: "هل أغطية جدران KAN Selection مقاومة للهب؟",
        answer:
          "يُدرج الكتالوج جميع منتجات KAN كمقاومة للهب. ولا تذكر القائمة معيارًا محددًا، لذا اطلب من BigTree وثائق الاختبار التي يحتاجها استشاري السلامة من الحريق أو الجهة المختصة في مشروعك.",
      },
      {
        question: "مِمَّ تُصنع أغطية جدران KAN Selection؟",
        answer:
          "يُدرجها الكتالوج من البوليستر (PES)، منسوجة بالجاكار وبطباعة رقمية أو مصبوغة الخيوط. وهي مُدرجة للاستخدام الداخلي.",
      },
      {
        question: "أين أجد جميع تصاميم KAN Selection؟",
        answer:
          "تعرض هذه الصفحة نماذج فقط. وتجد جميع أغطية جدران KAN Selection في كتالوج BigTree على bigtree-group.com. وتُسمّى المنتجات برمز اللون ضمن كل تصميم، مثل Monstera C1v5، فدوّن التصميم واللون لإرفاقهما بطلبك.",
      },
      {
        question: "كيف أحصل على السعر؟",
        answer:
          "تُحدَّد الأسعار لكل مشروع في عرض سعر: أرسل التصاميم والألوان ومساحات الجدران وموقع المشروع عبر واتساب أو نموذج التواصل.",
      },
    ],
  },
};
