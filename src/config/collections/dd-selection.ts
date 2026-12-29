import { catalogueUrl } from "@/config/catalogue";
import { site } from "@/config/site";
import type { Collection } from "./index";

const product = (slug: string) => `${site.groupWebsite}/product/${slug}/`;

const allProducts = `${site.groupWebsite}/selection/dd-selection/`;

/**
 * DD Selection: furniture, lighting and decorative objects. Every fact comes
 * from the collection's products in the BigTree catalogue (bigtree-group.com,
 * selection "dd-selection"), December 2026. Upholstered models are listed once
 * per catalogue fabric, so product names end with the fabric (for example
 * "Armchair – Philo 01 Fabric"). Flame retardant is tagged on many upholstered
 * products but not all, with no test standard named.
 */
export const ddSelection: Collection = {
  key: "dd-selection",
  name: "DD Selection",
  path: "/collections/dd-selection/",
  title: "DD Selection: Sofas, Chairs, Beds and Decor",
  description:
    "Sample modular sofas, chairs, bar stools, tables, beds and decor from the DD Selection, for hotel, restaurant and residential projects in the UAE and GCC.",
  summary:
    "Modular sofas, armchairs, bar stools, dining tables, boxspring beds, headboards, lighting and decorative objects.",
  categories: "Furniture, lighting and objects",
  headline: "DD Selection: sofas, chairs, beds and decor",
  intro:
    "Modular sofas, armchairs, bar stools, tables, boxspring beds, lamps and decorative objects from the BigTree catalogue, with upholstered models offered in a choice of catalogue fabrics, for hotel, contract and residential interiors.",
  heroAlt:
    "Lounge with a cream modular sofa in tufted sections, a round wooden coffee table with orange flowers, and sheer curtains",
  facts: [
    {
      title: "Product types",
      body: "Modular and corner sofas, armchairs, accent and dining chairs, bar stools, benches, tables, beds and headboards, lighting and decorative objects",
    },
    {
      title: "Upholstery",
      body: "Many models are listed in a set of catalogue fabrics, such as Attraction, Philo, Zena, Giant and Boho, and some in Levano leather. Each fabric version is its own product.",
    },
    {
      title: "Materials",
      body: "Beech wood, metal, glass, marble, travertine and alabaster, with fabric and foam upholstery",
    },
    {
      title: "Fire performance",
      body: "Many upholstered sofas, chairs, stools, benches, beds and headboards are listed as flame retardant in the catalogue, with no test standard named. Check each product and ask BigTree for certificates.",
    },
    { title: "Projects", body: "Contract, hospitality and residential interiors" },
  ],
  types: [
    {
      title: "Sofas",
      body: "Modular sofa systems with corner, chaise longue, armrest and backrest modules, plus 2, 3 and 4 seater sofas and sleeper sofas.",
    },
    {
      title: "Chairs",
      body: "Armchairs, accent and lounge chairs, swivel chairs and dining side chairs, many of them in each catalogue fabric.",
    },
    {
      title: "Bar stools and benches",
      body: "Bar chairs in high and low versions, low stools, and benches including storage benches.",
    },
    {
      title: "Tables",
      body: "Round, oval, rectangular and square dining tables, bistro and bar tables, and coffee, side and console tables.",
    },
    {
      title: "Bedroom",
      body: "Boxspring beds, headboards and nightstands. The beds and headboards are listed in each catalogue fabric.",
    },
    {
      title: "Lighting and objects",
      body: "Pendants, floor and table lamps, vases, centrepieces, candle holders and lanterns, planters, cushions, artworks and tableware.",
    },
  ],
  samples: [
    {
      key: "module-corner",
      title: "Module Corner – Attraction 13 Fabric",
      items: "Corner module for a modular sofa, in Attraction 13 fabric over foam",
      href: product("module-corner-attraction-13-fabric"),
      alt: "Grey corner sofa module with a back and seat in square tufted sections",
      ar: {
        title: "Module Corner – Attraction 13 Fabric",
        items: "وحدة زاوية لكنبة معيارية، بقماش Attraction 13 فوق حشوة من الإسفنج",
        alt: "وحدة زاوية رمادية لكنبة بظهر ومقعد من أقسام مربعة منجّدة",
      },
    },
    {
      key: "one-seater",
      title: "One-Seater – Cloud 28 Fabric",
      items: "Accent chair in Cloud 28 fabric, with beech wood, listed as flame retardant",
      href: product("one-seater-cloud-28-fabric"),
      alt: "Rust orange textured accent chair with a rounded back on dark legs",
      ar: {
        title: "One-Seater – Cloud 28 Fabric",
        items: "كرسي مميز بقماش Cloud 28، مع خشب الزان، مُدرج كمقاوم للهب",
        alt: "كرسي مميز بلون برتقالي صدئ وملمس محبب وظهر دائري على أرجل داكنة",
      },
    },
    {
      key: "bar-chair",
      title: "Bar chair High – Rhythm 01 Fabric",
      items:
        "High bar stool with a Rhythm 01 fabric seat, with beech wood, listed as flame retardant",
      href: product("bar-chair-high-rhythm-01-fabric-2"),
      alt: "Bar stool with a round cream textured seat on a dark wooden frame with a ring footrest",
      ar: {
        title: "Bar chair High – Rhythm 01 Fabric",
        items: "كرسي بار مرتفع بمقعد من قماش Rhythm 01، مع خشب الزان، مُدرج كمقاوم للهب",
        alt: "كرسي بار بمقعد دائري كريمي بملمس محبب على هيكل خشبي داكن مع حلقة لسند القدمين",
      },
    },
    {
      key: "dining-table",
      title: "Dining Table M – Brown",
      items: "Round dining table in brown metal, size M",
      href: product("dining-table-m-brown-3"),
      alt: "Round dining table with a glossy brown top on a cone-shaped base",
      ar: {
        title: "Dining Table M – Brown",
        items: "طاولة طعام دائرية من المعدن باللون البني، بالمقاس M",
        alt: "طاولة طعام دائرية بسطح بني لامع على قاعدة مخروطية",
      },
    },
    {
      key: "boxspring",
      title: "Boxspring – Giant 37 Fabric",
      items:
        "Boxspring bed in Giant 37 fabric, with foam and Scandinavian whitewood, listed as flame retardant",
      href: product("dione-boxspring-giant-37-fabric"),
      alt: "Boxspring bed with an olive green fabric base, a white mattress and slim dark legs",
      ar: {
        title: "Boxspring – Giant 37 Fabric",
        items:
          "سرير boxspring بقماش Giant 37، مع الإسفنج والخشب الأبيض الاسكندنافي، مُدرج كمقاوم للهب",
        alt: "سرير boxspring بقاعدة من قماش أخضر زيتوني ومرتبة بيضاء وأرجل داكنة رفيعة",
      },
    },
    {
      key: "centerpiece",
      title: "Centerpiece L – Red",
      items: "Red travertine centrepiece, 20 cm across and 40 cm high",
      href: product("centerpiece-l-red"),
      alt: "Red travertine centrepiece made of stacked cylinders",
      ar: {
        title: "Centerpiece L – Red",
        items: "قطعة ديكور مركزية من الترافرتين الأحمر، بقطر 20 سم وارتفاع 40 سم",
        alt: "قطعة ديكور مركزية من الترافرتين الأحمر على شكل أسطوانات متراكبة",
      },
    },
  ],
  catalogueHref: allProducts,
  more: [
    {
      label: "All DD Selection products",
      href: allProducts,
      ar: { label: "جميع منتجات DD Selection" },
    },
    {
      label: "Seating",
      href: `${catalogueUrl}/furniture/seating/`,
      ar: { label: "المقاعد" },
    },
    {
      label: "Tables",
      href: `${catalogueUrl}/furniture/tables/`,
      ar: { label: "الطاولات" },
    },
    {
      label: "Bedroom furniture",
      href: `${catalogueUrl}/furniture/bedroom/`,
      ar: { label: "أثاث غرف النوم" },
    },
    {
      label: "Lighting",
      href: `${catalogueUrl}/lighting/`,
      ar: { label: "الإضاءة" },
    },
    {
      label: "Decorative objects",
      href: `${catalogueUrl}/objects/decoratives/`,
      ar: { label: "قطع الديكور" },
    },
  ],
  related: [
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
      question: "What is the DD Selection?",
      answer:
        "A collection of furniture, lighting and decorative objects in the BigTree catalogue: modular sofas, chairs, bar stools, tables, beds and headboards, lamps and accessories for contract, hospitality and residential interiors.",
    },
    {
      question: "Can I choose the upholstery fabric?",
      answer:
        "Many models are listed in several catalogue fabrics, such as Attraction, Philo, Zena and Giant, and some in Levano leather. Each fabric version is its own product, named after the fabric, for example Armchair – Philo 01 Fabric.",
    },
    {
      question: "Is DD Selection furniture flame retardant?",
      answer:
        "Many upholstered sofas, chairs, stools, benches, beds and headboards are listed as flame retardant in the BigTree catalogue, but not all. The catalogue does not name a test standard, so check the product page and ask BigTree for the test certificates your project or local authority requires.",
    },
    {
      question: "Is the DD Selection suitable for hotels?",
      answer:
        "Yes. The catalogue lists every DD Selection product for contract, hospitality and residential interiors. It includes guest room pieces such as boxspring beds, headboards and nightstands, as well as lounge, restaurant and bar seating.",
    },
    {
      question: "Where can I see every DD Selection product?",
      answer:
        "This page shows a sample. Every DD Selection product, with its fabric and finish, is in the BigTree catalogue on bigtree-group.com. Note the product names for your enquiry.",
    },
    {
      question: "How do I get a price or CAD files?",
      answer:
        "Prices are confirmed per project in a quotation: send the products, quantities and project location by WhatsApp or through the contact form. DWG, SketchUp, Revit and PDF files can be requested through the CAD and 3D form.",
    },
  ],
  ar: {
    title: "DD Selection: كنب وكراسٍ وأسرّة وديكور",
    description:
      "نماذج من الكنب المعياري والكراسي وكراسي البار والطاولات والأسرّة وقطع الديكور ضمن DD Selection، لمشاريع الفنادق والمطاعم والمنازل في الإمارات والخليج.",
    summary:
      "كنب معياري وكراسٍ بذراعين وكراسي بار وطاولات طعام وأسرّة boxspring ولوحات رأس وإضاءة وقطع ديكور.",
    categories: "الأثاث والإضاءة وقطع الديكور",
    headline: "DD Selection: كنب وكراسٍ وأسرّة وديكور",
    intro:
      "كنب معياري وكراسٍ بذراعين وكراسي بار وطاولات وأسرّة boxspring ومصابيح وقطع ديكور من كتالوج BigTree، مع توفر الموديلات المنجّدة بعدة أقمشة من الكتالوج، للمساحات الداخلية الفندقية والتجارية والسكنية.",
    heroAlt:
      "صالة بكنبة معيارية كريمية من أقسام منجّدة وطاولة قهوة خشبية دائرية عليها زهور برتقالية وستائر شفافة",
    facts: [
      {
        title: "أنواع المنتجات",
        body: "كنب معياري وكنب زاوية، وكراسٍ بذراعين، وكراسٍ مميزة وكراسي طعام، وكراسي بار، ومقاعد طويلة، وطاولات، وأسرّة ولوحات رأس، وإضاءة، وقطع ديكور",
      },
      {
        title: "التنجيد",
        body: "تُدرج موديلات كثيرة بمجموعة من أقمشة الكتالوج، مثل Attraction وPhilo وZena وGiant وBoho، وبعضها بجلد Levano. وكل نسخة قماش منتج مستقل.",
      },
      {
        title: "الخامات",
        body: "خشب الزان والمعدن والزجاج والرخام والترافرتين والمرمر، مع تنجيد من القماش والإسفنج",
      },
      {
        title: "الأداء أمام الحريق",
        body: "يُدرج الكتالوج كثيرًا من الكنب والكراسي والمقاعد والأسرّة ولوحات الرأس المنجّدة كمقاومة للهب دون ذكر معيار اختبار. راجع كل منتج واطلب الشهادات من BigTree.",
      },
      { title: "المشاريع", body: "المساحات الداخلية التجارية والفندقية والسكنية" },
    ],
    types: [
      {
        title: "الكنب",
        body: "أنظمة كنب معيارية بوحدات زاوية وشيز لونج وذراعين وظهر، إضافةً إلى كنب بمقعدين وثلاثة وأربعة مقاعد وكنب سرير.",
      },
      {
        title: "الكراسي",
        body: "كراسٍ بذراعين، وكراسٍ مميزة وكراسي استرخاء، وكراسٍ دوّارة، وكراسي طعام جانبية، وكثير منها متوفر بكل قماش من أقمشة الكتالوج.",
      },
      {
        title: "كراسي البار والمقاعد الطويلة",
        body: "كراسي بار بنسختين مرتفعة ومنخفضة، ومقاعد منخفضة، ومقاعد طويلة منها مقاعد بتخزين.",
      },
      {
        title: "الطاولات",
        body: "طاولات طعام دائرية وبيضاوية ومستطيلة ومربعة، وطاولات بيسترو وبار، وطاولات قهوة وجانبية وكونسول.",
      },
      {
        title: "غرف النوم",
        body: "أسرّة boxspring ولوحات رأس وطاولات جانبية. وتُدرج الأسرّة ولوحات الرأس بكل قماش من أقمشة الكتالوج.",
      },
      {
        title: "الإضاءة وقطع الديكور",
        body: "مصابيح معلّقة ومصابيح أرضية ومكتبية، ومزهريات، وقطع مركزية، وحوامل شموع وفوانيس، وأحواض نباتات، ووسائد، ولوحات فنية، وأدوات مائدة.",
      },
    ],
    faq: [
      {
        question: "ما هي مجموعة DD Selection؟",
        answer:
          "مجموعة من الأثاث والإضاءة وقطع الديكور في كتالوج BigTree: كنب معياري وكراسٍ وكراسي بار وطاولات وأسرّة ولوحات رأس ومصابيح وإكسسوارات للمساحات الداخلية التجارية والفندقية والسكنية.",
      },
      {
        question: "هل يمكنني اختيار قماش التنجيد؟",
        answer:
          "تُدرج موديلات كثيرة بعدة أقمشة من الكتالوج، مثل Attraction وPhilo وZena وGiant، وبعضها بجلد Levano. وكل نسخة قماش منتج مستقل يحمل اسم القماش، مثل Armchair – Philo 01 Fabric.",
      },
      {
        question: "هل أثاث DD Selection مقاوم للهب؟",
        answer:
          "يُدرج كتالوج BigTree كثيرًا من الكنب والكراسي والمقاعد والأسرّة ولوحات الرأس المنجّدة كمقاومة للهب، ولكن ليس جميعها. ولا يذكر الكتالوج معيار اختبار، لذا راجع صفحة المنتج واطلب من BigTree شهادات الاختبار التي يتطلبها مشروعك أو الجهة المختصة.",
      },
      {
        question: "هل تناسب مجموعة DD Selection الفنادق؟",
        answer:
          "نعم. يُدرج الكتالوج جميع منتجات DD Selection للمساحات الداخلية التجارية والفندقية والسكنية. وتضم قطعًا لغرف الضيوف مثل أسرّة boxspring ولوحات الرأس والطاولات الجانبية، إضافةً إلى مقاعد للصالات والمطاعم والبارات.",
      },
      {
        question: "أين أجد جميع منتجات DD Selection؟",
        answer:
          "تعرض هذه الصفحة نماذج فقط. وتجد جميع منتجات DD Selection بأقمشتها وتشطيباتها في كتالوج BigTree على bigtree-group.com. دوّن أسماء المنتجات لإرفاقها بطلبك.",
      },
      {
        question: "كيف أحصل على السعر أو ملفات CAD؟",
        answer:
          "تُحدَّد الأسعار لكل مشروع في عرض سعر: أرسل المنتجات والكميات وموقع المشروع عبر واتساب أو نموذج التواصل. ويمكن طلب ملفات DWG وSketchUp وRevit وPDF عبر نموذج طلب ملفات CAD و3D.",
      },
    ],
  },
};
