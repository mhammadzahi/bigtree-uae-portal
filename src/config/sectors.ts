import { catalogueUrl, type CatalogueRange } from "@/config/catalogue";
import type { PageEntry } from "@/config/pages";
import { sectorLinks, serviceAreaText } from "@/config/site";
import type { FaqItem } from "@/lib/json-ld";

/** A link with its Arabic label. Hrefs are catalogue URLs or English site paths. */
type Link = { label: string; href: string; ar: { label: string } };

/** The sector's text in Arabic, overriding the English fields of the same name. */
type SectorArabic = {
  title: string;
  description: string;
  label: string;
  headline: string;
  intro: string;
  heroAlt: string;
  areasHeading: string;
  areas: { title: string; body: string }[];
  faq: FaqItem[];
};

export type Sector = Omit<PageEntry, "ar"> & {
  key: "hotel" | "restaurant" | "office";
  /** Breadcrumb and link label, from sectorLinks. */
  label: string;
  headline: string;
  intro: string;
  heroAlt: string;
  areasHeading: string;
  areas: { title: string; body: string }[];
  ranges: CatalogueRange[];
  /** Further catalogue categories for this sector. */
  more: Link[];
  /** Insights guides and other pages on this site. */
  related: Link[];
  faq: FaqItem[];
  ar: SectorArabic;
};

const linkFor = (key: number) => sectorLinks[key];

/**
 * Project type pages under /commercial-furniture/. Hand-written for three
 * sectors (never generated per city or keyword). Ranges and product types come
 * from the BigTree catalogue (bigtree-group.com), December 2026; FAQ answers
 * use catalogue facts and confirmed business details only.
 */
export const sectors: Sector[] = [
  {
    key: "hotel",
    label: linkFor(0).label,
    path: linkFor(0).href,
    title: "Hotel Furniture Supplier in Dubai, UAE & GCC",
    description:
      "Hotel furniture supplier for Dubai, the UAE and GCC: beds, lobby sofas, lounge chairs, tables, drapery and bathroom fixtures for hotels. Request a quotation.",
    headline: "Hotel furniture supplier for Dubai, UAE and GCC projects",
    intro:
      "Furniture, fabrics and fixtures for guest rooms, lobbies, all day dining and public areas in hotels and serviced apartments, from the BigTree catalogue.",
    heroAlt: "Blue upholstered sofa with pink and blue cushions in a dark panelled interior",
    areasHeading: "Furniture for every area of a hotel",
    areas: [
      {
        title: "Guest rooms",
        body: "Beds and headboards, nightstands, lounge chairs, drapery, bedding sets and guestroom accessories.",
      },
      {
        title: "Lobbies and lounges",
        body: "Sofas, lounge and accent chairs, coffee and side tables, rugs and lighting.",
      },
      {
        title: "All day dining",
        body: "Dining chairs, dining and café tables, bar stools and tableware.",
      },
      {
        title: "Pool decks and terraces",
        body: "Outdoor sofas, lounge and dining chairs, tables, parasols and outdoor lighting.",
      },
      {
        title: "Bathrooms",
        body: "Washbasins, countertops, mirrors, shower trays and bathtubs.",
      },
    ],
    ranges: [
      {
        key: "beds",
        title: "Beds and headboards",
        items: "Beds and headboards for guest rooms",
        href: `${catalogueUrl}/furniture/bedroom/`,
        alt: "Boxspring bed base upholstered in brown fabric with a white mattress",
        ar: {
          title: "الأسرّة واللوحات الرأسية",
          items: "أسرّة ولوحات رأسية لغرف النزلاء",
          alt: "قاعدة سرير بوكس سبرينغ منجدة بقماش بني مع مرتبة بيضاء",
        },
      },
      {
        key: "sofas",
        title: "Sofas",
        items: "Linear and modular sofas, sectionals, chaise longues and daybeds for lobbies",
        href: `${catalogueUrl}/furniture/seating/sofas/`,
        alt: "Curved chaise sofa upholstered in light beige fabric",
        ar: {
          title: "الكنب",
          items: "كنب مستقيم ومعياري وكنب زاوية وأرائك شيزلونغ وأسرّة نهارية للردهات",
          alt: "كنبة شيزلونغ منحنية منجدة بقماش بيج فاتح",
        },
      },
      {
        key: "lounge-chairs",
        title: "Lounge and accent chairs",
        items: "Accent, swivel and lounge chairs, daybeds and ottomans",
        href: `${catalogueUrl}/furniture/seating/lounge-chairs/`,
        alt: "Rounded accent chair upholstered in a green botanical print fabric",
        ar: {
          title: "كراسي الاسترخاء والكراسي المميزة",
          items: "كراسي مميزة ودوّارة وكراسي استرخاء وأسرّة نهارية وعثمانيات",
          alt: "كرسي مميز مستدير منجد بقماش مطبوع بنقوش نباتية خضراء",
        },
      },
      {
        key: "tables",
        title: "Coffee and side tables",
        items: "Coffee, side, end and console tables",
        href: `${catalogueUrl}/furniture/tables/lounge-tables/`,
        alt: "Square side table with a travertine look top on a round pedestal base",
        ar: {
          title: "طاولات القهوة والطاولات الجانبية",
          items: "طاولات قهوة وجانبية وطرفية وكونسول",
          alt: "طاولة جانبية مربعة بسطح يشبه الترافرتين على قاعدة دائرية",
        },
      },
      {
        key: "drapery",
        title: "Drapery fabrics",
        items: "Blackout and dimout drapery fabrics, voiles and nets",
        href: `${catalogueUrl}/fabrics/drapery-fabrics/`,
        alt: "White sheer drapery fabric with fine vertical grey stripes",
        ar: {
          title: "أقمشة الستائر",
          items: "أقمشة ستائر معتمة كلياً وجزئياً، وأقمشة فوال وشبك",
          alt: "قماش ستائر أبيض شفاف بخطوط عمودية رمادية رفيعة",
        },
      },
      {
        key: "bathroom",
        title: "Bathroom fixtures",
        items: "Washbasins, countertops, mirrors, shower trays and bathtubs",
        href: `${catalogueUrl}/furniture/fixtures/`,
        alt: "White freestanding washbasin with a wall mounted tap",
        ar: {
          title: "تجهيزات الحمّامات",
          items: "مغاسل وأسطح ومرايا وقواعد دش وأحواض استحمام",
          alt: "مغسلة بيضاء قائمة بذاتها مع صنبور مثبت على الجدار",
        },
      },
    ],
    more: [
      {
        label: "Guestroom accessories",
        href: `${catalogueUrl}/objects/horeca-objects/guestroom/`,
        ar: { label: "إكسسوارات غرف النزلاء" },
      },
      {
        label: "Bedding sets",
        href: `${catalogueUrl}/objects/bed-and-baths/bedding-sets-bed-and-baths/`,
        ar: { label: "أطقم الأسرّة" },
      },
      {
        label: "Outdoor furniture",
        href: `${catalogueUrl}/outdoor-2/`,
        ar: { label: "الأثاث الخارجي" },
      },
      { label: "Lighting", href: `${catalogueUrl}/lighting/`, ar: { label: "الإضاءة" } },
      { label: "Rugs", href: `${catalogueUrl}/floor-coverings/`, ar: { label: "السجاد" } },
    ],
    related: [
      {
        label: "AP Selection: Corian bathroom fixtures",
        href: "/collections/ap-selection/",
        ar: { label: "AP Selection: تجهيزات حمّامات من Corian" },
      },
      {
        label: "AZ Selection: flame retardant curtain fabrics",
        href: "/collections/az-selection/",
        ar: { label: "AZ Selection: أقمشة ستائر مقاومة للهب" },
      },
      {
        label: "LDP Selection: outdoor and indoor rugs",
        href: "/collections/ldp-selection/",
        ar: { label: "LDP Selection: سجاد خارجي وداخلي" },
      },
      {
        label: "KAN Selection: fabric wallcoverings and wallpaper",
        href: "/collections/kan-selection/",
        ar: { label: "KAN Selection: أغطية جدران قماشية وورق جدران" },
      },
      {
        label: "VC Selection: bollard and outdoor wall lights",
        href: "/collections/vc-selection/",
        ar: { label: "VC Selection: أعمدة إنارة وإضاءة جدارية خارجية" },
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
      {
        label: "What FF&E means and how it is procured",
        href: "/insights/what-is-ffe/",
        ar: { label: "ما هو FF&E؟ المعنى وخطوات التوريد" },
      },
      {
        label: "Outdoor furniture materials for GCC hotels",
        href: "/insights/outdoor-furniture-materials/",
        ar: { label: "خامات الأثاث الخارجي لفنادق الخليج" },
      },
    ],
    faq: [
      {
        question: "What hotel furniture does BigTree supply?",
        answer:
          "Beds and headboards, nightstands, sofas, lounge and accent chairs, coffee and side tables, dining chairs and tables, outdoor furniture and bathroom fixtures, plus drapery, bedding sets, guestroom accessories, lighting and rugs.",
      },
      {
        question: "Does BigTree supply blackout curtain fabrics for guest rooms?",
        answer:
          "Yes. The drapery range includes blackout and dimout fabrics, alongside voiles and nets.",
      },
      {
        question: "Can I get CAD files for hotel furniture?",
        answer:
          "Yes. Request DWG, SKP, RFA and PDF specification files at bigtree.ae/resources/cad-3d-models/. Our sales team emails the files available for each product.",
      },
      {
        question: "Which countries does BigTree supply hotel furniture to?",
        answer: `BigTree serves projects across the GCC, including the ${serviceAreaText()}.`,
      },
      {
        question: "Are prices published?",
        answer: "No. Pricing is confirmed per project in a quotation.",
      },
    ],
    ar: {
      label: linkFor(0).ar.label,
      title: "مورد أثاث الفنادق في دبي والإمارات والخليج",
      description:
        "أسرّة وكنب للردهات وكراسي استرخاء وطاولات وأقمشة ستائر وتجهيزات حمّامات للفنادق والشقق الفندقية في الإمارات والخليج. اطلب عرض سعر.",
      headline: "مورد أثاث الفنادق لمشاريع دبي والإمارات ودول الخليج",
      intro:
        "أثاث وأقمشة وتجهيزات لغرف النزلاء والردهات والمطاعم والمساحات العامة في الفنادق والشقق الفندقية، من كتالوج BigTree.",
      heroAlt: "كنبة منجدة زرقاء بوسائد وردية وزرقاء في مساحة داخلية بألواح خشبية داكنة",
      areasHeading: "أثاث لكل مساحة في الفندق",
      areas: [
        {
          title: "غرف النزلاء",
          body: "أسرّة ولوحات رأسية وطاولات بجانب السرير وكراسي استرخاء وستائر وأطقم أسرّة وإكسسوارات غرف النزلاء.",
        },
        {
          title: "الردهات وصالات الاستراحة",
          body: "كنب وكراسي استرخاء وكراسي مميزة وطاولات قهوة وطاولات جانبية وسجاد وإضاءة.",
        },
        {
          title: "المطاعم على مدار اليوم",
          body: "كراسي طعام وطاولات طعام ومقاهٍ وكراسي بار وأدوات مائدة.",
        },
        {
          title: "أسطح المسابح والتراسات",
          body: "كنب خارجي وكراسي استرخاء وطعام وطاولات ومظلات وإضاءة خارجية.",
        },
        {
          title: "الحمّامات",
          body: "مغاسل وأسطح ومرايا وقواعد دش وأحواض استحمام.",
        },
      ],
      faq: [
        {
          question: "ما أثاث الفنادق الذي توفره BigTree؟",
          answer:
            "أسرّة ولوحات رأسية وطاولات بجانب السرير وكنب وكراسي استرخاء وكراسي مميزة وطاولات قهوة وطاولات جانبية وكراسي وطاولات طعام وأثاث خارجي وتجهيزات حمّامات، إضافة إلى الستائر وأطقم الأسرّة وإكسسوارات غرف النزلاء والإضاءة والسجاد.",
        },
        {
          question: "هل توفر BigTree أقمشة ستائر معتمة لغرف النزلاء؟",
          answer: "نعم. تشمل تشكيلة الستائر أقمشة معتمة كلياً وجزئياً، إلى جانب أقمشة الفوال والشبك.",
        },
        {
          question: "هل يمكنني الحصول على ملفات CAD لأثاث الفنادق؟",
          answer:
            "نعم. اطلب ملفات DWG وSKP وRFA ومواصفات PDF من \u2066bigtree.ae/ar/resources/cad-3d-models/\u2069، ويرسل فريق المبيعات الملفات المتوفرة لكل منتج عبر البريد الإلكتروني.",
        },
        {
          question: "ما الدول التي تورّد إليها BigTree أثاث الفنادق؟",
          answer: `تخدم BigTree المشاريع في دول مجلس التعاون الخليجي، ومنها ${serviceAreaText("ar")}.`,
        },
        {
          question: "هل الأسعار منشورة؟",
          answer: "لا. تُؤكَّد الأسعار لكل مشروع في عرض سعر.",
        },
      ],
    },
  },
  {
    key: "restaurant",
    label: linkFor(1).label,
    path: linkFor(1).href,
    title: "Restaurant & Café Furniture in Dubai & UAE",
    description:
      "Restaurant furniture for Dubai, the UAE and GCC: dining chairs, bar stools, benches, restaurant and café tables for restaurants, cafés and bars. Get a quote.",
    headline: "Restaurant and café furniture for UAE and GCC projects",
    intro:
      "Restaurant furniture from the BigTree catalogue: dining chairs, bar stools, benches and tables for restaurants, cafés, bars and F&B outlets.",
    heroAlt:
      "Upholstered dining armchair, round café table with a dark top and a rust bouclé bar stool",
    areasHeading: "Furniture for every part of a restaurant",
    areas: [
      {
        title: "Café chairs",
        body: "Dining armchairs, side chairs and stackable chairs. Many are listed in several upholstery fabrics and leathers.",
      },
      {
        title: "Restaurant tables",
        body: "Round, oval, rectangular and square dining tables, café and bar tables, and separate table bases.",
      },
      {
        title: "Bar and café stools",
        body: "Low and high back bar stools and bar chairs for counters, with low stools for lower seating.",
      },
      {
        title: "Lounges and waiting areas",
        body: "Benches, sofas, lounge chairs and low stools.",
      },
      {
        title: "Outdoor café furniture",
        body: "Outdoor dining chairs and bar stools, café and dining tables, table bases and parasols for terraces.",
      },
      { title: "Tabletop", body: "Restaurant and bar accessories, dinnerware and drinkware." },
    ],
    ranges: [
      {
        key: "dining-chairs",
        title: "Dining chairs",
        items: "Dining armchairs, side chairs and stackable chairs",
        href: `${catalogueUrl}/furniture/seating/dining-chairs/`,
        alt: "Upholstered dining armchair with a curved back and light timber legs",
        ar: {
          title: "كراسي الطعام",
          items: "كراسي طعام بذراعين ومن دون ذراعين وكراسي قابلة للتكديس",
          alt: "كرسي طعام منجد بذراعين وظهر منحني وأرجل خشبية فاتحة",
        },
      },
      {
        key: "bar-stools",
        title: "Bar stools",
        items: "Low and high back bar stools and bar chairs",
        href: `${catalogueUrl}/furniture/seating/stools/bar-stools/`,
        alt: "High bar chair upholstered in rust bouclé on slim black legs",
        ar: {
          title: "كراسي البار",
          items: "كراسي بار بظهر منخفض وعالٍ ومقاعد بار",
          alt: "كرسي بار عالٍ منجد بقماش بوكليه بلون الصدأ على أرجل سوداء رفيعة",
        },
      },
      {
        key: "benches",
        title: "Benches",
        items: "Upholstered and outdoor benches",
        href: `${catalogueUrl}/furniture/seating/stools/benches/`,
        alt: "Low bench with a green bouclé seat on dark timber legs",
        ar: {
          title: "المقاعد الطويلة",
          items: "مقاعد طويلة منجدة وخارجية",
          alt: "مقعد طويل منخفض بمقعد من البوكليه الأخضر على أرجل خشبية داكنة",
        },
      },
      {
        key: "tables",
        title: "Dining and café tables",
        items: "Round, oval, rectangular, square, café and bar tables, and table bases",
        href: `${catalogueUrl}/furniture/tables/dining-tables/`,
        alt: "Round café table with a glossy dark top on a pedestal base",
        ar: {
          title: "طاولات الطعام والمقاهي",
          items: "طاولات دائرية وبيضاوية ومستطيلة ومربعة وطاولات مقاهٍ وبار، وقواعد طاولات",
          alt: "طاولة مقهى دائرية بسطح داكن لامع على قاعدة مركزية",
        },
      },
      {
        key: "outdoor",
        title: "Outdoor furniture",
        items: "Outdoor dining chairs, stools, dining tables and parasols",
        href: `${catalogueUrl}/outdoor-2/`,
        alt: "Outdoor lounge set with a rounded grey sofa, armchair and low round table",
        ar: {
          title: "الأثاث الخارجي",
          items: "كراسي طعام خارجية ومقاعد عالية وطاولات طعام ومظلات",
          alt: "طقم جلوس خارجي بكنبة رمادية مستديرة وكرسي بذراعين وطاولة منخفضة دائرية",
        },
      },
      {
        key: "accessories",
        title: "Restaurant and bar accessories",
        items: "Napkin holders, table reserve plates, blenders and tableware",
        href: `${catalogueUrl}/objects/horeca-objects/restaurant-bar/`,
        alt: "Set of brass nesting bowls",
        ar: {
          title: "إكسسوارات المطاعم والبارات",
          items: "حوامل مناديل ولوحات حجز الطاولات وخلاطات وأدوات مائدة",
          alt: "مجموعة أوعية نحاسية متداخلة",
        },
      },
    ],
    more: [
      {
        label: "Low stools",
        href: `${catalogueUrl}/furniture/seating/stools/`,
        ar: { label: "المقاعد المنخفضة" },
      },
      {
        label: "Tableware",
        href: `${catalogueUrl}/objects/tableware/`,
        ar: { label: "أدوات المائدة" },
      },
      {
        label: "Pendants",
        href: `${catalogueUrl}/lighting/pendants/`,
        ar: { label: "الإضاءة المعلقة" },
      },
      {
        label: "Upholstery fabrics",
        href: `${catalogueUrl}/fabrics/`,
        ar: { label: "أقمشة التنجيد" },
      },
      { label: "Leathers", href: `${catalogueUrl}/leathers/`, ar: { label: "الجلود" } },
    ],
    related: [
      {
        label: "DD Selection: sofas, chairs, beds and decor",
        href: "/collections/dd-selection/",
        ar: { label: "DD Selection: كنب وكراسٍ وأسرّة وديكور" },
      },
      {
        label: "BNT Selection: 3D concrete wall panels and decor",
        href: "/collections/bnt-selection/",
        ar: { label: "BNT Selection: ألواح جدران 3D وديكور خرساني" },
      },
      {
        label: "VC Selection: bollard and outdoor wall lights",
        href: "/collections/vc-selection/",
        ar: { label: "VC Selection: أعمدة إنارة وإضاءة جدارية خارجية" },
      },
      {
        label: "How to brief a furniture and materials quotation",
        href: "/insights/how-to-brief-a-project-quotation/",
        ar: { label: "كيف تُعدّ طلب عرض سعر للأثاث والخامات" },
      },
      {
        label: "Planning outdoor furniture and lighting for hospitality projects",
        href: "/insights/outdoor-furniture-and-lighting/",
        ar: { label: "تخطيط الأثاث والإضاءة الخارجية لمشاريع الضيافة" },
      },
      {
        label: "What FF&E means and how it is procured",
        href: "/insights/what-is-ffe/",
        ar: { label: "ما هو FF&E؟ المعنى وخطوات التوريد" },
      },
      {
        label: "Outdoor furniture materials for GCC hotels",
        href: "/insights/outdoor-furniture-materials/",
        ar: { label: "خامات الأثاث الخارجي لفنادق الخليج" },
      },
    ],
    faq: [
      {
        question: "What restaurant seating does BigTree supply?",
        answer:
          "Dining armchairs, side chairs and stackable chairs, low and high back bar stools and bar chairs, benches, low stools, sofas and lounge chairs, and outdoor dining chairs and stools.",
      },
      {
        question: "Does BigTree supply restaurant tables and table bases?",
        answer:
          "Yes. The catalogue includes round, oval, rectangular, square, café and bar tables, and separate table bases.",
      },
      {
        question: "Can I choose the upholstery for dining chairs and bar stools?",
        answer:
          "Many dining chairs and bar chairs are listed in several upholstery fabrics and leathers. Include your preferred finish in your enquiry and our team will confirm the options for that product.",
      },
      {
        question: "Can I estimate a budget for a café or restaurant?",
        answer:
          "Yes. The project estimator at bigtree.ae/project-estimator/ covers café and restaurant projects: choose the number of seats and the style.",
      },
      {
        question: "Are prices published?",
        answer: "No. Pricing is confirmed per project in a quotation.",
      },
    ],
    ar: {
      label: linkFor(1).ar.label,
      title: "أثاث المطاعم والمقاهي في دبي والإمارات",
      description:
        "أثاث مطاعم لدبي والإمارات والخليج: كراسي طعام وكراسي بار ومقاعد طويلة وطاولات مطاعم ومقاهٍ للمطاعم والمقاهي والبارات. اطلب عرض سعر.",
      headline: "أثاث المطاعم والمقاهي لمشاريع الإمارات ودول الخليج",
      intro:
        "كراسي طعام وكراسي بار ومقاعد طويلة وطاولات للمطاعم والمقاهي والبارات ومنافذ الأغذية والمشروبات، من كتالوج BigTree.",
      heroAlt:
        "كرسي طعام منجد بذراعين وطاولة مقهى دائرية بسطح داكن وكرسي بار من البوكليه بلون الصدأ",
      areasHeading: "أثاث لكل جزء من المطعم",
      areas: [
        {
          title: "كراسي المقاهي",
          body: "كراسي طعام بذراعين ومن دون ذراعين وكراسي قابلة للتكديس، يتوفر كثير منها بعدة أقمشة تنجيد وجلود.",
        },
        {
          title: "طاولات المطاعم",
          body: "طاولات طعام دائرية وبيضاوية ومستطيلة ومربعة، وطاولات مقاهٍ وبار، وقواعد طاولات منفصلة.",
        },
        {
          title: "كراسي البار ومقاعد المقاهي",
          body: "كراسي بار بظهر منخفض وعالٍ ومقاعد بار للكاونترات، مع مقاعد منخفضة للجلسات المنخفضة.",
        },
        {
          title: "صالات الاستراحة ومناطق الانتظار",
          body: "مقاعد طويلة وكنب وكراسي استرخاء ومقاعد منخفضة.",
        },
        {
          title: "أثاث المقاهي الخارجي",
          body: "كراسي طعام وكراسي بار خارجية، وطاولات مقاهٍ وطعام، وقواعد طاولات ومظلات للتراسات.",
        },
        {
          title: "مستلزمات الطاولة",
          body: "إكسسوارات المطاعم والبارات وأدوات التقديم والمشروبات.",
        },
      ],
      faq: [
        {
          question: "ما مقاعد المطاعم التي توفرها BigTree؟",
          answer:
            "كراسي طعام بذراعين ومن دون ذراعين وكراسي قابلة للتكديس، وكراسي بار ومقاعد بار بظهر منخفض وعالٍ، ومقاعد طويلة ومقاعد منخفضة وكنب وكراسي استرخاء، وكراسي طعام ومقاعد عالية خارجية.",
        },
        {
          question: "هل توفر BigTree طاولات المطاعم وقواعد الطاولات؟",
          answer:
            "نعم. يشمل الكتالوج طاولات دائرية وبيضاوية ومستطيلة ومربعة وطاولات مقاهٍ وبار، وقواعد طاولات منفصلة.",
        },
        {
          question: "هل يمكنني اختيار التنجيد لكراسي الطعام وكراسي البار؟",
          answer:
            "تتوفر كثير من كراسي الطعام وكراسي البار بعدة أقمشة تنجيد وجلود. اذكر التشطيب المفضل في طلبك وسيؤكد فريقنا الخيارات المتاحة لذلك المنتج.",
        },
        {
          question: "هل يمكنني تقدير ميزانية لمقهى أو مطعم؟",
          answer:
            "نعم. تغطي أداة تقدير الميزانية على \u2066bigtree.ae/ar/project-estimator/\u2069 مشاريع المقاهي والمطاعم: اختر عدد المقاعد والطراز.",
        },
        {
          question: "هل الأسعار منشورة؟",
          answer: "لا. تُؤكَّد الأسعار لكل مشروع في عرض سعر.",
        },
      ],
    },
  },
  {
    key: "office",
    label: linkFor(2).label,
    path: linkFor(2).href,
    title: "Office Furniture in Dubai, UAE & GCC",
    description:
      "Office furniture for Dubai, the UAE and GCC: desks, office and lounge chairs, reception sofas, tables, storage and games tables. Request a quotation.",
    headline: "Office furniture for Dubai, UAE and GCC projects",
    intro:
      "Desks, reception and breakout seating, tables and storage for offices and corporate fit outs, from the BigTree catalogue.",
    heroAlt: "Desk with a dark top on slim black legs against a concrete wall",
    areasHeading: "Furniture for every area of an office",
    areas: [
      {
        title: "Executive offices",
        body: "Executive desks, storage, lounge chairs and side tables.",
      },
      { title: "Work areas", body: "Work desks, shelving and storage." },
      {
        title: "Reception",
        body: "Sofas, lounge chairs, coffee and side tables, rugs and lighting.",
      },
      {
        title: "Breakout areas",
        body: "Lounge and swivel chairs, café tables, stools and games tables.",
      },
    ],
    ranges: [
      {
        key: "desks",
        title: "Desks",
        items: "Work desks and executive desks",
        href: `${catalogueUrl}/furniture/desks-furniture/`,
        alt: "Long desk with a grey top on black trapezoid steel legs",
        ar: {
          title: "المكاتب",
          items: "مكاتب عمل ومكاتب تنفيذية",
          alt: "مكتب طويل بسطح رمادي على أرجل فولاذية سوداء شبه منحرفة",
        },
      },
      {
        key: "sofas",
        title: "Reception sofas",
        items: "Linear and modular sofas and sectionals",
        href: `${catalogueUrl}/furniture/seating/sofas/`,
        alt: "Curved chaise sofa upholstered in light beige fabric",
        ar: {
          title: "كنب الاستقبال",
          items: "كنب مستقيم ومعياري وكنب زاوية",
          alt: "كنبة شيزلونغ منحنية منجدة بقماش بيج فاتح",
        },
      },
      {
        key: "lounge-chairs",
        title: "Lounge and swivel chairs",
        items: "Swivel, accent and lounge chairs, and ottomans",
        href: `${catalogueUrl}/furniture/seating/lounge-chairs/`,
        alt: "Blue upholstered swivel chair on a five star base with castors",
        ar: {
          title: "كراسي الاسترخاء والكراسي الدوّارة",
          items: "كراسي دوّارة ومميزة وكراسي استرخاء وعثمانيات",
          alt: "كرسي دوّار منجد باللون الأزرق على قاعدة خماسية بعجلات",
        },
      },
      {
        key: "tables",
        title: "Coffee and side tables",
        items: "Coffee, side, end and console tables",
        href: `${catalogueUrl}/furniture/tables/lounge-tables/`,
        alt: "Square side table with a travertine look top on a round pedestal base",
        ar: {
          title: "طاولات القهوة والطاولات الجانبية",
          items: "طاولات قهوة وجانبية وطرفية وكونسول",
          alt: "طاولة جانبية مربعة بسطح يشبه الترافرتين على قاعدة دائرية",
        },
      },
      {
        key: "storage",
        title: "Storage and shelving",
        items: "Shelving, sideboards and cabinets",
        href: `${catalogueUrl}/furniture/storage/`,
        alt: "Low sideboard with an olive lacquered front and slim metal legs",
        ar: {
          title: "وحدات التخزين والرفوف",
          items: "رفوف وخزائن جانبية وخزائن",
          alt: "خزانة جانبية منخفضة بواجهة مطلية بلون زيتوني وأرجل معدنية رفيعة",
        },
      },
      {
        key: "games",
        title: "Games tables",
        items: "Pool, table tennis, foosball, air hockey and multi-game tables for breakout areas",
        href: `${catalogueUrl}/furniture/entertainment-furniture/`,
        alt: "Air hockey table with a black frame and an overhead scoreboard",
        ar: {
          title: "طاولات الألعاب",
          items:
            "طاولات بلياردو وتنس طاولة وكرة قدم طاولة وهوكي هوائي وطاولات ألعاب متعددة لمناطق الاستراحة",
          alt: "طاولة هوكي هوائي بإطار أسود ولوحة نتائج علوية",
        },
      },
    ],
    more: [
      {
        label: "Café tables",
        href: `${catalogueUrl}/furniture/tables/dining-tables/cafe-tables/`,
        ar: { label: "طاولات المقاهي" },
      },
      {
        label: "Stools",
        href: `${catalogueUrl}/furniture/seating/stools/`,
        ar: { label: "المقاعد العالية والمنخفضة" },
      },
      { label: "Lighting", href: `${catalogueUrl}/lighting/`, ar: { label: "الإضاءة" } },
      { label: "Rugs", href: `${catalogueUrl}/floor-coverings/`, ar: { label: "السجاد" } },
      {
        label: "Textile wallcoverings",
        href: `${catalogueUrl}/wallcoverings/textiles/`,
        ar: { label: "أغطية الجدران من القماش" },
      },
    ],
    related: [
      {
        label: "DK Selection: upholstery and curtain fabrics",
        href: "/collections/dk-selection/",
        ar: { label: "DK Selection: أقمشة تنجيد وستائر" },
      },
      {
        label: "STLZ Selection: upholstery leathers",
        href: "/collections/stlz-selection/",
        ar: { label: "STLZ Selection: جلود للتنجيد" },
      },
      {
        label: "KAN Selection: fabric wallcoverings and wallpaper",
        href: "/collections/kan-selection/",
        ar: { label: "KAN Selection: أغطية جدران قماشية وورق جدران" },
      },
      {
        label: "How to brief a furniture and materials quotation",
        href: "/insights/how-to-brief-a-project-quotation/",
        ar: { label: "كيف تُعدّ طلب عرض سعر للأثاث والخامات" },
      },
      {
        label: "A guide to upholstery fabric, drapery and leather types",
        href: "/insights/upholstery-fabric-and-leather-types/",
        ar: { label: "دليل أنواع أقمشة التنجيد والستائر والجلود" },
      },
      {
        label: "What FF&E means and how it is procured",
        href: "/insights/what-is-ffe/",
        ar: { label: "ما هو FF&E؟ المعنى وخطوات التوريد" },
      },
    ],
    faq: [
      {
        question: "What office furniture does BigTree supply?",
        answer:
          "Work desks and executive desks, reception sofas, lounge, accent and swivel chairs, coffee and side tables, café tables and stools, storage and shelving, and games tables.",
      },
      {
        question: "Does BigTree supply furniture for breakout areas?",
        answer:
          "Yes. The catalogue includes lounge and swivel chairs, café tables, stools, and pool, table tennis, foosball, air hockey and multi-game tables.",
      },
      {
        question: "Can I estimate a budget for an office project?",
        answer:
          "Yes. The project estimator at bigtree.ae/project-estimator/ covers office projects: choose the number of workstations and the style.",
      },
      {
        question: "Can I get CAD files for office furniture?",
        answer:
          "Yes. Request DWG, SKP, RFA and PDF specification files at bigtree.ae/resources/cad-3d-models/. Our sales team emails the files available for each product.",
      },
      {
        question: "Which countries does BigTree supply office furniture to?",
        answer: `BigTree serves projects across the GCC, including the ${serviceAreaText()}.`,
      },
    ],
    ar: {
      label: linkFor(2).ar.label,
      title: "أثاث المكاتب في دبي والإمارات والخليج",
      description:
        "مكاتب وكنب استقبال وكراسي استرخاء ودوّارة وطاولات ووحدات تخزين وطاولات ألعاب للمكاتب وأعمال التجهيز في الإمارات والخليج. اطلب عرض سعر.",
      headline: "أثاث المكاتب لمشاريع دبي والإمارات ودول الخليج",
      intro:
        "مكاتب ومقاعد للاستقبال ومناطق الاستراحة وطاولات ووحدات تخزين للمكاتب وأعمال تجهيز الشركات، من كتالوج BigTree.",
      heroAlt: "مكتب بسطح داكن على أرجل سوداء رفيعة أمام جدار خرساني",
      areasHeading: "أثاث لكل مساحة في المكتب",
      areas: [
        {
          title: "المكاتب التنفيذية",
          body: "مكاتب تنفيذية ووحدات تخزين وكراسي استرخاء وطاولات جانبية.",
        },
        { title: "مساحات العمل", body: "مكاتب عمل ورفوف ووحدات تخزين." },
        {
          title: "الاستقبال",
          body: "كنب وكراسي استرخاء وطاولات قهوة وطاولات جانبية وسجاد وإضاءة.",
        },
        {
          title: "مناطق الاستراحة",
          body: "كراسي استرخاء ودوّارة وطاولات مقاهٍ ومقاعد عالية وطاولات ألعاب.",
        },
      ],
      faq: [
        {
          question: "ما أثاث المكاتب الذي توفره BigTree؟",
          answer:
            "مكاتب عمل ومكاتب تنفيذية وكنب استقبال وكراسي استرخاء ومميزة ودوّارة وطاولات قهوة وطاولات جانبية وطاولات مقاهٍ ومقاعد عالية ووحدات تخزين ورفوف وطاولات ألعاب.",
        },
        {
          question: "هل توفر BigTree أثاثاً لمناطق الاستراحة؟",
          answer:
            "نعم. يشمل الكتالوج كراسي استرخاء ودوّارة وطاولات مقاهٍ ومقاعد عالية، وطاولات بلياردو وتنس طاولة وكرة قدم طاولة وهوكي هوائي وطاولات ألعاب متعددة.",
        },
        {
          question: "هل يمكنني تقدير ميزانية لمشروع مكتب؟",
          answer:
            "نعم. تغطي أداة تقدير الميزانية على \u2066bigtree.ae/ar/project-estimator/\u2069 مشاريع المكاتب: اختر عدد محطات العمل والطراز.",
        },
        {
          question: "هل يمكنني الحصول على ملفات CAD لأثاث المكاتب؟",
          answer:
            "نعم. اطلب ملفات DWG وSKP وRFA ومواصفات PDF من \u2066bigtree.ae/ar/resources/cad-3d-models/\u2069، ويرسل فريق المبيعات الملفات المتوفرة لكل منتج عبر البريد الإلكتروني.",
        },
        {
          question: "ما الدول التي تورّد إليها BigTree أثاث المكاتب؟",
          answer: `تخدم BigTree المشاريع في دول مجلس التعاون الخليجي، ومنها ${serviceAreaText("ar")}.`,
        },
      ],
    },
  },
];
