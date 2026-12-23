import { catalogueUrl } from "@/config/catalogue";
import { site } from "@/config/site";
import type { Collection } from "./index";

const product = (slug: string) => `${site.groupWebsite}/product/${slug}/`;

const allProducts = `${site.groupWebsite}/selection/ldp-selection/`;

const areaRugs = `${catalogueUrl}/floor-coverings/rugs-floor-covering/area-rugs-rugs-floor-covering`;

/**
 * LDP Selection: jacquard flatweave area rugs. Every fact comes from the
 * collection's products in the BigTree catalogue (bigtree-group.com,
 * selection "ldp-selection"), December 2026. Products are named by colourway,
 * so sample titles put the design first (the design is the product's child
 * "collection" term). Type, composition, sizes and features are structured
 * attributes. Some design descriptions mention cotton chenille yarns while
 * the composition attribute says polyester (rPET), so the page states what is
 * listed and sends composition questions to BigTree.
 */
export const ldpSelection: Collection = {
  key: "ldp-selection",
  name: "LDP Selection",
  path: "/collections/ldp-selection/",
  title: "LDP Selection: Indoor and Outdoor Area Rugs",
  description:
    "Sample jacquard flatweave rugs from the LDP Selection, from vintage medallions to modern graphics, listed for indoor and outdoor use, for UAE and GCC projects.",
  summary:
    "Jacquard flatweave area rugs in rectangular, runner and round formats, from distressed vintage and traditional designs to graphic, nature and city designs, listed for indoor and outdoor use.",
  categories: "Area rugs",
  headline: "LDP Selection: indoor and outdoor area rugs",
  intro:
    "Jacquard flatweave area rugs in rectangular, runner and round formats from the BigTree catalogue, from distressed vintage and traditional designs to graphic, nature and city designs, listed for indoor and outdoor use in hotel, office and residential projects.",
  heroAlt: "Lounge with a brick wall, dark leather sofas and a teal rug with white cherry blossoms",
  facts: [
    {
      title: "Product types",
      body: "Jacquard flatweave area rugs in rectangular, runner and round formats",
    },
    {
      title: "Designs",
      body: "Nearly 40 designs, from distressed vintage and reimagined traditional rugs to graphic, nature, city and statement designs. Most come in several colourways.",
    },
    {
      title: "Sizes",
      body: "Rectangular rugs from 80 × 150 cm to 280 × 390 cm, 80 × 250 cm runners, and rounds of 140 or 240 cm across. Sizes vary by design.",
    },
    {
      title: "Composition",
      body: "Listed as recycled polyester (rPET) for most rugs and polyester for a few. Some design descriptions mention cotton chenille yarns, so confirm the composition with BigTree.",
    },
    {
      title: "Use and projects",
      body: "Every rug is listed for indoor and outdoor use, and as antibacterial and colour fast. Most are also listed for contract, hospitality and residential projects.",
    },
  ],
  types: [
    {
      title: "Vintage and distressed",
      body: "Designs with faded, distressed patterns for a vintage look, such as Medallion, with its central medallion, and Streaks.",
    },
    {
      title: "Traditional, reimagined",
      body: "Designs drawn from traditional rugs and textiles, such as Suzani, Kasak, Ushak, Tabriz, Bakhtiari, Kilim, Berber and Antalia.",
    },
    {
      title: "Graphic and abstract",
      body: "Modern designs such as Papercut, Shapes, Module, Chess, Lagoon, Cracks, Ribbon and Fresque.",
    },
    {
      title: "Nature",
      body: "Designs inspired by nature, such as Sakura cherry blossoms, Coral, Japanese Pond and Baobab.",
    },
    {
      title: "Cities",
      body: "Round rugs inspired by Amsterdam, Dubai, London, New York, Paris and Tokyo.",
    },
    {
      title: "Statement designs",
      body: "Single-motif and art-inspired rugs, such as Tiger, Lobster, Memento Mori, Dorado and Graffito.",
    },
  ],
  samples: [
    {
      key: "medallion",
      title: "Medallion Blue Night",
      items: "Distressed rug with a central medallion, in sizes from 80 × 150 cm to 280 × 390 cm",
      href: product("blue-night"),
      alt: "Faded navy blue rug with a pale central medallion",
      ar: {
        title: "Medallion Blue Night",
        items: "سجادة بمظهر باهت مع ميدالية مركزية، بمقاسات من 80 × 150 سم إلى 280 × 390 سم",
        alt: "سجادة زرقاء كحلية باهتة بميدالية مركزية فاتحة",
      },
    },
    {
      key: "suzani",
      title: "Suzani Nordic",
      items:
        "Rug with florals drawn from Suzani embroidery, in sizes from 140 × 200 cm to 280 × 390 cm",
      href: product("nordic"),
      alt: "Navy rug with orange, white and green flowers on scrolling vines",
      ar: {
        title: "Suzani Nordic",
        items:
          "سجادة بزخارف زهرية مستوحاة من تطريز السوزاني، بمقاسات من 140 × 200 سم إلى 280 × 390 سم",
        alt: "سجادة كحلية بزهور برتقالية وبيضاء وخضراء على أغصان ملتفة",
      },
    },
    {
      key: "papercut",
      title: "Papercut Rust",
      items:
        "Rug with cut-paper shapes, in rectangular sizes, an 80 × 250 cm runner and rounds of 140 or 240 cm",
      href: product("rust"),
      alt: "Rust red and cream rug with blocky cut-paper shapes",
      ar: {
        title: "Papercut Rust",
        items:
          "سجادة بأشكال تشبه الورق المقصوص، بمقاسات مستطيلة وممر بمقاس 80 × 250 سم وسجادة دائرية بقطر 140 أو 240 سم",
        alt: "سجادة باللونين الأحمر الصدئي والكريمي بأشكال كتلية تشبه الورق المقصوص",
      },
    },
    {
      key: "sakura",
      title: "Sakura Lake Blue",
      items: "Rug with a cherry blossom pattern, in rectangular sizes and rounds of 140 or 240 cm",
      href: product("lake-blue"),
      alt: "Close-up of a teal rug with white cherry blossoms",
      ar: {
        title: "Sakura Lake Blue",
        items: "سجادة بنقشة أزهار الكرز، بمقاسات مستطيلة وسجادة دائرية بقطر 140 أو 240 سم",
        alt: "لقطة قريبة لسجادة بلون أزرق مخضر بأزهار كرز بيضاء",
      },
    },
    {
      key: "streaks",
      title: "Streaks Long Island Blue",
      items:
        "Distressed rug with abstract streaks, in rectangular sizes, an 80 × 250 cm runner and rounds of 140 or 240 cm",
      href: product("long-island-blue"),
      alt: "Close-up of a pale blue and white rug with a streaked, distressed pattern",
      ar: {
        title: "Streaks Long Island Blue",
        items:
          "سجادة بمظهر باهت مع خطوط تجريدية، بمقاسات مستطيلة وممر بمقاس 80 × 250 سم وسجادة دائرية بقطر 140 أو 240 سم",
        alt: "لقطة قريبة لسجادة بالأزرق الفاتح والأبيض بنقشة مخططة باهتة",
      },
    },
    {
      key: "shapes",
      title: "Shapes Duck Song",
      items:
        "Rug with interlocking abstract forms and textured effects, from 100 × 140 cm to 280 × 390 cm and a 240 cm round",
      href: product("duck-song"),
      alt: "Rug with interlocking abstract shapes in navy, blue, yellow and cream",
      ar: {
        title: "Shapes Duck Song",
        items:
          "سجادة بأشكال تجريدية متداخلة وتأثيرات ملمسية، بمقاسات من 100 × 140 سم إلى 280 × 390 سم وسجادة دائرية بقطر 240 سم",
        alt: "سجادة بأشكال تجريدية متداخلة بالكحلي والأزرق والأصفر والكريمي",
      },
    },
  ],
  catalogueHref: allProducts,
  more: [
    {
      label: "All LDP Selection products",
      href: allProducts,
      ar: { label: "جميع منتجات LDP Selection" },
    },
    {
      label: "Area rugs",
      href: `${areaRugs}/`,
      ar: { label: "السجاد" },
    },
    {
      label: "Round rugs",
      href: `${areaRugs}/round-rugs/`,
      ar: { label: "السجاد الدائري" },
    },
    {
      label: "Floor coverings",
      href: `${catalogueUrl}/floor-coverings/`,
      ar: { label: "أغطية الأرضيات" },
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
      label: "Restaurant seating",
      href: "/commercial-furniture/restaurant-seating-uae/",
      ar: { label: "مقاعد المطاعم" },
    },
    {
      label: "Office furniture",
      href: "/commercial-furniture/office-furniture-uae/",
      ar: { label: "أثاث المكاتب" },
    },
  ],
  faq: [
    {
      question: "What is the LDP Selection?",
      answer:
        "A collection of jacquard flatweave area rugs in the BigTree catalogue, in rectangular, runner and round formats, from distressed vintage and traditional designs to graphic, nature and city designs.",
    },
    {
      question: "Can LDP Selection rugs be used outdoors?",
      answer:
        "The catalogue lists every LDP rug for both indoor and outdoor use. Tell BigTree where the rug will go, such as a covered terrace or a poolside, so the team can confirm suitability and care.",
    },
    {
      question: "What sizes are LDP Selection rugs made in?",
      answer:
        "Rectangular rugs come in sizes from 80 × 150 cm to 280 × 390 cm, with 80 × 250 cm runners and rounds of 140 or 240 cm across in some designs. Each product page lists its sizes.",
    },
    {
      question: "What are LDP Selection rugs made of?",
      answer:
        "The catalogue lists most rugs as recycled polyester (rPET) and a few as polyester. Some design descriptions mention cotton chenille yarns, so ask BigTree to confirm the composition of the rugs you shortlist.",
    },
    {
      question: "Where can I see every LDP Selection rug?",
      answer:
        "This page shows a sample. Every LDP Selection rug is in the BigTree catalogue on bigtree-group.com. Products are named by colourway within each design, such as Medallion Blue Night: note the design, colourway and size for your enquiry.",
    },
    {
      question: "How do I get a price?",
      answer:
        "Prices are confirmed per project in a quotation: send the designs, colourways, sizes and quantities and the project location by WhatsApp or through the contact form.",
    },
  ],
  ar: {
    title: "LDP Selection: سجاد للأماكن الداخلية والخارجية",
    description:
      "نماذج من سجاد الجاكار المسطّح ضمن LDP Selection، من الميداليات العتيقة إلى التصاميم الجرافيكية، مُدرج للاستخدام الداخلي والخارجي، لمشاريع الإمارات والخليج.",
    summary:
      "سجاد جاكار مسطّح بأشكال مستطيلة وممرات ودائرية، من التصاميم العتيقة الباهتة والتقليدية إلى التصاميم الجرافيكية والمستوحاة من الطبيعة والمدن، مُدرج للاستخدام الداخلي والخارجي.",
    categories: "السجاد",
    headline: "LDP Selection: سجاد للأماكن الداخلية والخارجية",
    intro:
      "سجاد جاكار مسطّح بأشكال مستطيلة وممرات ودائرية من كتالوج BigTree، من التصاميم العتيقة الباهتة والتقليدية إلى التصاميم الجرافيكية والمستوحاة من الطبيعة والمدن، مُدرج للاستخدام الداخلي والخارجي في مشاريع الفنادق والمكاتب والمنازل.",
    heroAlt: "صالة بجدار من الطوب وكنبات جلدية داكنة وسجادة بلون أزرق مخضر بأزهار كرز بيضاء",
    facts: [
      {
        title: "أنواع المنتجات",
        body: "سجاد جاكار مسطّح بأشكال مستطيلة وممرات ودائرية",
      },
      {
        title: "التصاميم",
        body: "قرابة 40 تصميمًا، من السجاد العتيق الباهت والتقليدي بروح جديدة إلى التصاميم الجرافيكية والمستوحاة من الطبيعة والمدن والتصاميم اللافتة. ويتوفر معظمها بعدة ألوان.",
      },
      {
        title: "المقاسات",
        body: "سجاد مستطيل من 80 × 150 سم إلى 280 × 390 سم، وممرات بمقاس 80 × 250 سم، وسجاد دائري بقطر 140 أو 240 سم. وتختلف المقاسات حسب التصميم.",
      },
      {
        title: "التركيب",
        body: "مُدرج من البوليستر المعاد تدويره (rPET) لمعظم السجاد ومن البوليستر لعدد قليل منه. وتذكر أوصاف بعض التصاميم خيوط الشنيل القطنية، لذا أكّد التركيب مع BigTree.",
      },
      {
        title: "الاستخدام والمشاريع",
        body: "يُدرج الكتالوج جميع السجاد للاستخدام الداخلي والخارجي، وكمضاد للبكتيريا وثابت الألوان. ويُدرج معظمه أيضًا للمشاريع التجارية والفندقية والسكنية.",
      },
    ],
    types: [
      {
        title: "عتيق وباهت",
        body: "تصاميم بنقشات باهتة لمظهر عتيق، مثل Medallion بميداليته المركزية وStreaks.",
      },
      {
        title: "تقليدي بروح جديدة",
        body: "تصاميم مستوحاة من السجاد والمنسوجات التقليدية، مثل Suzani وKasak وUshak وTabriz وBakhtiari وKilim وBerber وAntalia.",
      },
      {
        title: "جرافيكي وتجريدي",
        body: "تصاميم عصرية مثل Papercut وShapes وModule وChess وLagoon وCracks وRibbon وFresque.",
      },
      {
        title: "الطبيعة",
        body: "تصاميم مستوحاة من الطبيعة، مثل أزهار الكرز في Sakura وCoral وJapanese Pond وBaobab.",
      },
      {
        title: "المدن",
        body: "سجاد دائري مستوحى من أمستردام ودبي ولندن ونيويورك وباريس وطوكيو.",
      },
      {
        title: "تصاميم لافتة",
        body: "سجاد بزخرفة واحدة أو مستوحى من الفن، مثل Tiger وLobster وMemento Mori وDorado وGraffito.",
      },
    ],
    faq: [
      {
        question: "ما هي مجموعة LDP Selection؟",
        answer:
          "مجموعة من سجاد الجاكار المسطّح في كتالوج BigTree، بأشكال مستطيلة وممرات ودائرية، من التصاميم العتيقة الباهتة والتقليدية إلى التصاميم الجرافيكية والمستوحاة من الطبيعة والمدن.",
      },
      {
        question: "هل يمكن استخدام سجاد LDP Selection في الأماكن الخارجية؟",
        answer:
          "يُدرج الكتالوج جميع سجاد LDP للاستخدام الداخلي والخارجي. أخبر BigTree بمكان السجادة، مثل شرفة مسقوفة أو محيط مسبح، ليؤكد الفريق ملاءمتها وطريقة العناية بها.",
      },
      {
        question: "ما مقاسات سجاد LDP Selection؟",
        answer:
          "يتوفر السجاد المستطيل بمقاسات من 80 × 150 سم إلى 280 × 390 سم، مع ممرات بمقاس 80 × 250 سم وسجاد دائري بقطر 140 أو 240 سم في بعض التصاميم. وتُدرج صفحة كل منتج مقاساته.",
      },
      {
        question: "مِمَّ يُصنع سجاد LDP Selection؟",
        answer:
          "يُدرج الكتالوج معظم السجاد من البوليستر المعاد تدويره (rPET) وعددًا قليلًا منه من البوليستر. وتذكر أوصاف بعض التصاميم خيوط الشنيل القطنية، لذا اطلب من BigTree تأكيد تركيب السجاد الذي تختاره.",
      },
      {
        question: "أين أجد جميع سجاد LDP Selection؟",
        answer:
          "تعرض هذه الصفحة نماذج فقط. وتجد جميع سجاد LDP Selection في كتالوج BigTree على bigtree-group.com. وتُسمّى المنتجات باللون ضمن كل تصميم، مثل Medallion Blue Night، فدوّن التصميم واللون والمقاس لإرفاقها بطلبك.",
      },
      {
        question: "كيف أحصل على السعر؟",
        answer:
          "تُحدَّد الأسعار لكل مشروع في عرض سعر: أرسل التصاميم والألوان والمقاسات والكميات وموقع المشروع عبر واتساب أو نموذج التواصل.",
      },
    ],
  },
};
