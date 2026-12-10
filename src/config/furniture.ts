import { catalogueUrl, type CatalogueRange } from "@/config/catalogue";

export const furnitureCatalogueUrl = `${catalogueUrl}/furniture/`;

/**
 * Furniture ranges on /commercial-furniture/, also listed in llms.txt and the
 * page's structured data (kept in sync by tests). Product types and images come
 * from the BigTree catalogue (bigtree-group.com), December 2026.
 */
export const furnitureRanges: CatalogueRange[] = [
  {
    key: "sofas",
    title: "Sofas",
    items: "Linear and modular sofas, sectionals, chaise longues, daybeds and sofa beds",
    href: `${catalogueUrl}/furniture/seating/sofas/`,
    alt: "Curved chaise sofa upholstered in light beige fabric",
    ar: {
      title: "الكنب",
      items: "كنب مستقيم ومعياري وكنب زاوية وأرائك شيزلونغ وأسرّة نهارية وكنب سرير",
      alt: "كنبة شيزلونغ منحنية منجدة بقماش بيج فاتح",
    },
  },
  {
    key: "seating",
    title: "Chairs, stools and benches",
    items:
      "Dining armchairs and side chairs, lounge, accent and swivel chairs, bar stools, benches, ottomans and poufs",
    href: `${catalogueUrl}/furniture/seating/`,
    alt: "Upholstered dining armchair with a curved back and light timber legs",
    ar: {
      title: "الكراسي والمقاعد العالية والمقاعد الطويلة",
      items:
        "كراسي طعام بذراعين ومن دون ذراعين، وكراسي استرخاء وكراسي مميزة ودوّارة، وكراسي بار، ومقاعد طويلة، وعثمانيات ومقاعد بوف",
      alt: "كرسي طعام منجد بذراعين وظهر منحني وأرجل خشبية فاتحة",
    },
  },
  {
    key: "tables",
    title: "Tables",
    items:
      "Coffee, side and console tables, round, rectangular, café and bar tables, and table bases",
    href: `${catalogueUrl}/furniture/tables/`,
    alt: "Square side table with a travertine look top on a round pedestal base",
    ar: {
      title: "الطاولات",
      items:
        "طاولات قهوة وجانبية وكونسول، وطاولات دائرية ومستطيلة وطاولات مقاهٍ وبار، وقواعد طاولات",
      alt: "طاولة جانبية مربعة بسطح يشبه الترافرتين على قاعدة دائرية",
    },
  },
  {
    key: "outdoor",
    title: "Outdoor furniture",
    items:
      "Outdoor sofas, lounge and dining chairs, stools, dining and lounge tables, and parasols",
    href: `${catalogueUrl}/outdoor-2/`,
    alt: "Outdoor lounge set with a rounded grey sofa, armchair and low round table",
    ar: {
      title: "الأثاث الخارجي",
      items: "كنب خارجي وكراسي استرخاء وطعام ومقاعد عالية وطاولات طعام واسترخاء ومظلات",
      alt: "طقم جلوس خارجي بكنبة رمادية مستديرة وكرسي بذراعين وطاولة منخفضة دائرية",
    },
  },
  {
    key: "storage",
    title: "Storage",
    items: "Shelving, sideboards and cabinets",
    href: `${catalogueUrl}/furniture/storage/`,
    alt: "Low sideboard with an olive lacquered front and slim metal legs",
    ar: {
      title: "وحدات التخزين",
      items: "رفوف وخزائن جانبية وخزائن",
      alt: "خزانة جانبية منخفضة بواجهة مطلية بلون زيتوني وأرجل معدنية رفيعة",
    },
  },
  {
    key: "bedrooms",
    title: "Bedrooms",
    items: "Beds, headboards and nightstands",
    href: `${catalogueUrl}/furniture/bedroom/`,
    alt: "Boxspring bed base upholstered in brown fabric with a white mattress",
    ar: {
      title: "غرف النوم",
      items: "أسرّة ولوحات رأسية وطاولات بجانب السرير",
      alt: "قاعدة سرير بوكس سبرينغ منجدة بقماش بني مع مرتبة بيضاء",
    },
  },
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
    key: "games",
    title: "Games tables",
    items: "Pool, table tennis, foosball, air hockey and multi-game tables",
    href: `${catalogueUrl}/furniture/entertainment-furniture/`,
    alt: "Air hockey table with a black frame and an overhead scoreboard",
    ar: {
      title: "طاولات الألعاب",
      items: "طاولات بلياردو وتنس طاولة وكرة قدم طاولة وهوكي هوائي وطاولات ألعاب متعددة",
      alt: "طاولة هوكي هوائي بإطار أسود ولوحة نتائج علوية",
    },
  },
  {
    key: "bathroom",
    title: "Bathroom fixtures",
    items: "Washbasins, countertops, mirrors, shower trays, bathtubs and bathroom accessories",
    href: `${catalogueUrl}/furniture/fixtures/`,
    alt: "White freestanding washbasin with a wall mounted tap",
    ar: {
      title: "تجهيزات الحمّامات",
      items: "مغاسل وأسطح ومرايا وقواعد دش وأحواض استحمام وإكسسوارات حمّام",
      alt: "مغسلة بيضاء قائمة بذاتها مع صنبور مثبت على الجدار",
    },
  },
];
