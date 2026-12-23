import { catalogueUrl } from "@/config/catalogue";
import { site } from "@/config/site";
import type { Collection } from "./index";

const product = (slug: string) => `${site.groupWebsite}/product/${slug}/`;

const allLines = `${site.groupWebsite}/collection/az-selection/`;

/**
 * AZ Selection: flame retardant curtain fabrics and outdoor acrylics. Every
 * fact comes from the collection's products in the BigTree catalogue
 * (bigtree-group.com, collection "az-selection" and its fabric lines),
 * December 2026. The catalogue lists the FR lines as "Flame Retardant" without
 * naming a test standard, so this page says only that and sends certificate
 * questions to BigTree. Products are named by line and colour code.
 */
export const azSelection: Collection = {
  key: "az-selection",
  name: "AZ Selection",
  path: "/collections/az-selection/",
  title: "AZ Selection: Flame Retardant Curtain Fabrics",
  description:
    "Sample flame retardant blackout, dimout and voile curtain fabrics and outdoor acrylics from the AZ Selection for hotel and contract projects in the UAE and GCC.",
  summary:
    "Flame retardant blackout, dimout, voile, printed and jacquard curtain fabrics, and solution-dyed acrylic outdoor fabrics.",
  categories: "Curtain and outdoor fabrics",
  headline: "AZ Selection: flame retardant curtain fabrics",
  intro:
    "Blackout, dimout, voile, printed and jacquard curtain fabrics listed as flame retardant, and solution-dyed acrylic fabrics for outdoor use, from the BigTree catalogue, for hotel, contract and residential projects.",
  heroAlt:
    "Fitting room with floor-length deep red curtains, a mirror framed with bulb lights and wedding dresses on a rail behind",
  facts: [
    {
      title: "Product types",
      body: "Blackout and dimout drapery, voiles, printed blackouts, jacquards and solution-dyed acrylic outdoor fabrics",
    },
    {
      title: "Composition",
      body: "The FR fabrics are 100% polyester, with an acrylic back coating on the blackouts and 25 to 28% recycled polyester in the Notte dimouts. The outdoor fabrics are 100% solution-dyed acrylic.",
    },
    {
      title: "Fire performance",
      body: "Every FR line is listed as flame retardant in the catalogue, with no test standard named. Ask BigTree for the certificates your project needs.",
    },
    {
      title: "Applications",
      body: "Curtains, blackout and dimout. The outdoor fabrics are also listed for upholstery, awnings and decorative use.",
    },
    {
      title: "Projects",
      body: "Contract, hospitality, workplace and residential interiors. Several FR lines are listed for interior marine use, and the solution-dyed acrylics for outdoor use.",
    },
  ],
  types: [
    {
      title: "Blackout drapery",
      body: "FR Twinface, Duplex, Double Face, Flamme, Linen and Night blackouts, made to block light, with an acrylic back coating. Several lines are listed as antibacterial and thermal resistant.",
    },
    {
      title: "Dimout drapery",
      body: "FR Sateen, Linara, Sunrise, Trench and Notte dimouts, which reduce light and glare without fully darkening a room. The Notte lines include recycled polyester.",
    },
    {
      title: "Voiles",
      body: "FR Canvas, Ynside, Ecoshade, Etamine, Eolo, Avir, Teva and Extralarge sheers that filter daylight, often layered with blackout or dimout curtains.",
    },
    {
      title: "Printed blackout",
      body: "FR Night 1000 Blackout, a printed blackout curtain fabric listed as antibacterial and thermal resistant.",
    },
    {
      title: "Plain drapery and jacquards",
      body: "FR Universal, Number One and Real plain drapery, and FR Atelier and FR Sketch jacquards, for curtains.",
    },
    {
      title: "Outdoor fabrics",
      body: "Solution Dyed Acrylic 800 to 805 jacquards, listed for outdoor use with weather resistance and colour fastness, for upholstery, awnings, curtains and decorative use.",
    },
  ],
  samples: [
    {
      key: "fr-twinface-blackout-917",
      title: "FR Twinface Blackout 917",
      items: "Blackout curtain fabric in red, 100% polyester with an acrylic back coating",
      href: product("917"),
      alt: "Deep wine-red fabric with a fine woven texture",
      ar: {
        title: "FR Twinface Blackout 917",
        items: "قماش ستائر تعتيم كامل باللون الأحمر، من البوليستر 100% بطبقة خلفية من الأكريليك",
        alt: "قماش أحمر نبيذي داكن بملمس منسوج ناعم",
      },
    },
    {
      key: "fr-sateen-dimout-961",
      title: "FR Sateen Dimout 961",
      items: "Dimout curtain fabric in brown, 100% polyester, also listed for interior marine use",
      href: product("961"),
      alt: "Plain taupe brown fabric with a smooth face",
      ar: {
        title: "FR Sateen Dimout 961",
        items:
          "قماش ستائر تعتيم جزئي باللون البني، من البوليستر 100%، ومُدرج أيضًا للاستخدام الداخلي في السفن واليخوت",
        alt: "قماش سادة بلون بني رمادي بسطح أملس",
      },
    },
    {
      key: "fr-notte-2100-dimout-070",
      title: "FR Notte 2100 Dimout 070",
      items: "Dimout curtain fabric in yellow, polyester with 28% recycled content",
      href: product("070-14"),
      alt: "Mustard yellow fabric with fine vertical slub lines",
      ar: {
        title: "FR Notte 2100 Dimout 070",
        items: "قماش ستائر تعتيم جزئي باللون الأصفر، من البوليستر بنسبة 28% معاد تدويره",
        alt: "قماش أصفر خردلي بخطوط رأسية دقيقة",
      },
    },
    {
      key: "fr-night-1000-blackout-082",
      title: "FR Night 1000 Blackout 082",
      items:
        "Printed blackout curtain fabric in green, listed as antibacterial and thermal resistant",
      href: product("082-4"),
      alt: "Green fabric printed with fine pale vertical streaks",
      ar: {
        title: "FR Night 1000 Blackout 082",
        items:
          "قماش ستائر تعتيم كامل مطبوع باللون الأخضر، مُدرج بخاصية مضادة للبكتيريا ومقاومة حرارية",
        alt: "قماش أخضر مطبوع بخطوط رأسية فاتحة دقيقة",
      },
    },
    {
      key: "fr-canvas-voile-020",
      title: "FR Canvas 020",
      items: "Voile in blue, 100% polyester, also listed for interior marine use",
      href: product("020-39"),
      alt: "Plain mid-blue fabric with a light, even weave",
      ar: {
        title: "FR Canvas 020",
        items:
          "قماش ستائر شفاف (voile) باللون الأزرق، من البوليستر 100%، ومُدرج أيضًا للاستخدام الداخلي في السفن واليخوت",
        alt: "قماش أزرق متوسط سادة بنسيج خفيف منتظم",
      },
    },
    {
      key: "solution-dyed-acrylic-800-040",
      title: "Solution Dyed Acrylic 800 040",
      items:
        "Outdoor jacquard in red, 100% solution-dyed acrylic, for upholstery, awnings and curtains",
      href: product("040-27"),
      alt: "Dusty red fabric with a fine two-tone weave",
      ar: {
        title: "Solution Dyed Acrylic 800 040",
        items:
          "قماش جاكار خارجي باللون الأحمر، من الأكريليك المصبوغ بالمحلول 100%، للتنجيد والمظلات والستائر",
        alt: "قماش أحمر باهت بنسيج دقيق بلونين",
      },
    },
  ],
  catalogueHref: allLines,
  more: [
    {
      label: "All AZ Selection fabric lines",
      href: allLines,
      ar: { label: "جميع خطوط أقمشة AZ Selection" },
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
      label: "Hotel furniture",
      href: "/commercial-furniture/hotel-furniture-uae/",
      ar: { label: "أثاث الفنادق" },
    },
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
      label: "Planning outdoor furniture and lighting for hospitality projects",
      href: "/insights/outdoor-furniture-and-lighting/",
      ar: { label: "تخطيط الأثاث والإضاءة الخارجية لمشاريع الضيافة" },
    },
  ],
  faq: [
    {
      question: "What is the AZ Selection?",
      answer:
        "A collection of curtain and outdoor fabrics in the BigTree catalogue: flame retardant (FR) blackout, dimout, voile, printed and jacquard curtain fabrics, and solution-dyed acrylic fabrics for outdoor use.",
    },
    {
      question: "Are AZ Selection fabrics flame retardant?",
      answer:
        "Every FR line is listed as flame retardant in the BigTree catalogue. The catalogue does not name a test standard, so ask BigTree for the test certificates your project or local authority requires before you specify. The Solution Dyed Acrylic outdoor fabrics are not listed as flame retardant.",
    },
    {
      question: "What is the difference between blackout and dimout fabric?",
      answer:
        "Blackout drapery is made to block light, for rooms that need to be dark, such as hotel guest rooms. Dimout drapery reduces light and glare without fully darkening the room. The AZ Selection has both, plus voiles to layer with them.",
    },
    {
      question: "Can AZ Selection fabrics be used outdoors?",
      answer:
        "The Solution Dyed Acrylic 800 to 805 lines are listed for outdoor use, with weather resistance and colour fastness, for upholstery, awnings, curtains and decorative use. The FR curtain fabrics are listed for indoor use.",
    },
    {
      question: "Where can I see every AZ Selection fabric?",
      answer:
        "This page shows a sample. Every line and colour is in the BigTree catalogue on bigtree-group.com. Each fabric is named by its line and colour code, such as FR Sateen Dimout 961: note both for your enquiry.",
    },
    {
      question: "How do I get a price?",
      answer:
        "Prices are confirmed per project in a quotation: send the fabric lines and colour codes, the quantity and the project location by WhatsApp or through the contact form.",
    },
  ],
  ar: {
    title: "AZ Selection: أقمشة ستائر مقاومة للهب",
    description:
      "نماذج من أقمشة ستائر التعتيم الكامل والجزئي والستائر الشفافة المقاومة للهب وأقمشة الأكريليك الخارجية ضمن AZ Selection، لمشاريع الفنادق في الإمارات والخليج.",
    summary:
      "أقمشة ستائر مقاومة للهب للتعتيم الكامل والجزئي وستائر شفافة ومطبوعة وجاكار، وأقمشة خارجية من الأكريليك المصبوغ بالمحلول.",
    categories: "أقمشة الستائر والأقمشة الخارجية",
    headline: "AZ Selection: أقمشة ستائر مقاومة للهب",
    intro:
      "أقمشة ستائر للتعتيم الكامل والجزئي وستائر شفافة ومطبوعة وجاكار مُدرجة كمقاومة للهب، وأقمشة من الأكريليك المصبوغ بالمحلول للاستخدام الخارجي، من كتالوج BigTree، لمشاريع الفنادق والمشاريع التجارية والسكنية.",
    heroAlt:
      "غرفة قياس بستائر حمراء داكنة تصل إلى الأرض ومرآة محاطة بمصابيح وفساتين زفاف معلّقة في الخلف",
    facts: [
      {
        title: "أنواع المنتجات",
        body: "أقمشة ستائر للتعتيم الكامل والجزئي، وستائر شفافة، وأقمشة تعتيم مطبوعة، وجاكار، وأقمشة خارجية من الأكريليك المصبوغ بالمحلول",
      },
      {
        title: "التركيب",
        body: "أقمشة FR من البوليستر 100%، مع طبقة خلفية من الأكريليك في أقمشة التعتيم الكامل، وبوليستر معاد تدويره بنسبة 25 إلى 28% في خطوط Notte للتعتيم الجزئي. أما الأقمشة الخارجية فمن الأكريليك المصبوغ بالمحلول 100%.",
      },
      {
        title: "الأداء أمام الحريق",
        body: "يُدرج الكتالوج جميع خطوط FR كمقاومة للهب دون ذكر معيار اختبار. اطلب من BigTree الشهادات التي يحتاجها مشروعك.",
      },
      {
        title: "الاستخدامات",
        body: "الستائر بنوعيها التعتيم الكامل والجزئي. وتُدرج الأقمشة الخارجية أيضًا للتنجيد والمظلات والاستخدامات الزخرفية.",
      },
      {
        title: "المشاريع",
        body: "المساحات الداخلية التجارية والفندقية والمكتبية والسكنية. وتُدرج عدة خطوط FR للاستخدام الداخلي في السفن واليخوت، وأقمشة الأكريليك المصبوغ بالمحلول للاستخدام الخارجي.",
      },
    ],
    types: [
      {
        title: "ستائر التعتيم الكامل",
        body: "خطوط FR Twinface وDuplex وDouble Face وFlamme وLinen وNight، المصممة لحجب الضوء، بطبقة خلفية من الأكريليك. وتُدرج عدة خطوط منها بخاصية مضادة للبكتيريا ومقاومة حرارية.",
      },
      {
        title: "ستائر التعتيم الجزئي",
        body: "خطوط FR Sateen وLinara وSunrise وTrench وNotte، التي تخفف الضوء والوهج دون إظلام الغرفة بالكامل. وتحتوي خطوط Notte على بوليستر معاد تدويره.",
      },
      {
        title: "الستائر الشفافة",
        body: "خطوط FR Canvas وYnside وEcoshade وEtamine وEolo وAvir وTeva وExtralarge، وهي أقمشة شفافة تُرشّح ضوء النهار، وغالبًا ما تُركّب مع ستائر التعتيم الكامل أو الجزئي.",
      },
      {
        title: "التعتيم المطبوع",
        body: "خط FR Night 1000 Blackout، قماش ستائر تعتيم كامل مطبوع مُدرج بخاصية مضادة للبكتيريا ومقاومة حرارية.",
      },
      {
        title: "أقمشة سادة وجاكار",
        body: "أقمشة ستائر سادة من خطوط FR Universal وNumber One وReal، وأقمشة جاكار من خطوط FR Atelier وFR Sketch، للستائر.",
      },
      {
        title: "الأقمشة الخارجية",
        body: "أقمشة جاكار من خطوط Solution Dyed Acrylic من 800 إلى 805، مُدرجة للاستخدام الخارجي بمقاومة للعوامل الجوية وثبات للألوان، للتنجيد والمظلات والستائر والاستخدامات الزخرفية.",
      },
    ],
    faq: [
      {
        question: "ما هي مجموعة AZ Selection؟",
        answer:
          "مجموعة من أقمشة الستائر والأقمشة الخارجية في كتالوج BigTree: أقمشة ستائر مقاومة للهب (FR) للتعتيم الكامل والجزئي وستائر شفافة ومطبوعة وجاكار، وأقمشة من الأكريليك المصبوغ بالمحلول للاستخدام الخارجي.",
      },
      {
        question: "هل أقمشة AZ Selection مقاومة للهب؟",
        answer:
          "يُدرج كتالوج BigTree جميع خطوط FR كمقاومة للهب. ولا يذكر الكتالوج معيار اختبار، لذا اطلب من BigTree شهادات الاختبار التي يتطلبها مشروعك أو الجهة المختصة قبل اعتماد القماش. أما أقمشة Solution Dyed Acrylic الخارجية فليست مُدرجة كمقاومة للهب.",
      },
      {
        question: "ما الفرق بين قماش التعتيم الكامل والتعتيم الجزئي؟",
        answer:
          "صُممت ستائر التعتيم الكامل (blackout) لحجب الضوء في الغرف التي تحتاج إلى الظلام، مثل غرف الفنادق، بينما تخفف ستائر التعتيم الجزئي (dimout) الضوء والوهج دون إظلام الغرفة بالكامل. وتضم AZ Selection النوعين، إضافةً إلى ستائر شفافة تُركّب معهما.",
      },
      {
        question: "هل يمكن استخدام أقمشة AZ Selection في الأماكن الخارجية؟",
        answer:
          "تُدرج خطوط Solution Dyed Acrylic من 800 إلى 805 للاستخدام الخارجي، بمقاومة للعوامل الجوية وثبات للألوان، للتنجيد والمظلات والستائر والاستخدامات الزخرفية. أما أقمشة الستائر FR فمُدرجة للاستخدام الداخلي.",
      },
      {
        question: "أين أجد جميع أقمشة AZ Selection؟",
        answer:
          "تعرض هذه الصفحة نماذج فقط. وتجد جميع الخطوط والألوان في كتالوج BigTree على bigtree-group.com. ويُسمّى كل قماش باسم خطه ورمز لونه، مثل FR Sateen Dimout 961، فدوّن الاثنين لإرفاقهما بطلبك.",
      },
      {
        question: "كيف أحصل على السعر؟",
        answer:
          "تُحدَّد الأسعار لكل مشروع في عرض سعر: أرسل خطوط الأقمشة ورموز الألوان والكمية وموقع المشروع عبر واتساب أو نموذج التواصل.",
      },
    ],
  },
};
