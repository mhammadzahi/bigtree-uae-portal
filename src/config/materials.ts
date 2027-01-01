import { catalogueUrl, type CatalogueRange } from "@/config/catalogue";

/**
 * Material ranges on /materials/, also listed in llms.txt and the page's
 * structured data (kept in sync by tests). Product types and images come from
 * the BigTree catalogue (bigtree-group.com), December 2026.
 */
export const materialRanges: CatalogueRange[] = [
  {
    key: "upholstery",
    title: "Upholstery fabrics",
    items:
      "Velvet, bouclé, chenille, jacquard, mélange, woven, plain, dobby and leno weaves, wool effect, knitted, faux leather and suede",
    href: `${catalogueUrl}/fabrics/`,
    alt: "Fanned upholstery fabric swatches in neutral, red, purple and navy tones",
    ar: {
      title: "أقمشة التنجيد",
      items:
        "مخمل وبوكليه وشنيل وجاكار وميلانج ومنسوجات وأقمشة سادة ونسيج دوبي وليينو، وأقمشة بمظهر الصوف وأقمشة محبوكة وجلد صناعي وشامواه",
      alt: "عينات أقمشة تنجيد مفرودة بدرجات محايدة وبالأحمر والبنفسجي والكحلي",
    },
  },
  {
    key: "drapery",
    title: "Drapery fabrics and voiles",
    items: "Blackout and dimout drapery fabrics, voiles and nets",
    href: `${catalogueUrl}/fabrics/drapery-fabrics/`,
    alt: "White sheer drapery fabric with fine vertical grey stripes",
    ar: {
      title: "أقمشة الستائر والفوال",
      items: "أقمشة ستائر معتمة كلياً وجزئياً، وأقمشة فوال وشبك",
      alt: "قماش ستائر أبيض شفاف بخطوط عمودية رمادية رفيعة",
    },
  },
  {
    key: "leathers",
    title: "Leathers",
    items:
      "Pure aniline, semi aniline, pigmented, printed, laminated, embossed and velvet leathers",
    href: `${catalogueUrl}/leathers/`,
    alt: "Yellow upholstery leather hide draped over a stepladder",
    ar: {
      title: "الجلود",
      items: "جلود أنيلين خالص وشبه أنيلين ومصبوغة ومطبوعة ومصفحة ومنقوشة وجلود مخملية",
      alt: "جلد تنجيد أصفر ملقى على سلّم صغير",
    },
  },
  {
    key: "trimmings",
    title: "Trimmings",
    items: "Braids, ribbons and cords, decorative nails, buttons and threads",
    href: `${catalogueUrl}/fabrics/trimmings/`,
    alt: "Navy braided curtain tieback with a tassel",
    ar: {
      title: "إكسسوارات التنجيد",
      items: "ضفائر وأشرطة وحبال، ومسامير زخرفية وأزرار وخيوط",
      alt: "رباط ستارة مضفور بلون كحلي مع شرابة",
    },
  },
  {
    key: "wallcoverings",
    title: "Wallcoverings",
    items: "Textile wallcoverings and wall cladding tiles",
    href: `${catalogueUrl}/wallcoverings/`,
    alt: "Grey concrete wall cladding board with a faceted diamond pattern",
    ar: {
      title: "أغطية الجدران",
      items: "أغطية جدران من القماش وبلاطات تكسية جدران",
      alt: "لوح تكسية جدران من الخرسانة الرمادية بنقش ماسي متعدد الأوجه",
    },
  },
  {
    key: "lighting",
    title: "Lighting",
    items:
      "Pendants, wall lights, ceiling mounts, table and floor lamps, rechargeable lights, and outdoor bollard, flood, in ground and step lights",
    href: `${catalogueUrl}/lighting/`,
    alt: "Pendant light with a stacked ceramic and wood shade",
    ar: {
      title: "الإضاءة",
      items:
        "إضاءة معلقة وجدارية وسقفية ومصابيح مكتبية وأرضية وإضاءة قابلة لإعادة الشحن، وأعمدة إنارة خارجية وكشافات وإضاءة مدفونة في الأرض وإضاءة للدرج",
      alt: "مصباح معلق بغطاء متدرج من السيراميك والخشب",
    },
  },
  {
    key: "rugs",
    title: "Rugs",
    items: "Area rugs for hotel, restaurant and office interiors",
    href: `${catalogueUrl}/floor-coverings/`,
    alt: "Abstract green and white rug beneath a cream sofa on a polished concrete floor",
    ar: {
      title: "السجاد",
      items: "سجاد لمساحات الفنادق والمطاعم والمكاتب",
      alt: "سجادة تجريدية بالأخضر والأبيض أسفل كنبة بلون كريمي على أرضية خرسانية مصقولة",
    },
  },
  {
    key: "objects",
    title: "Decorative objects",
    items:
      "Vases, planters, candle holders and lanterns, centrepieces, wall art, sculptures, cushions and throws",
    href: `${catalogueUrl}/objects/`,
    alt: "Black sculptural objects on a stone plinth against a timber wall",
    ar: {
      title: "قطع الديكور",
      items:
        "مزهريات وأحواض نباتات وحوامل شموع وفوانيس وقطع مركزية للطاولات ولوحات جدارية ومنحوتات ووسائد وأغطية",
      alt: "قطع نحتية سوداء على قاعدة حجرية أمام جدار خشبي",
    },
  },
  {
    key: "horeca",
    title: "Hospitality accessories",
    items:
      "Guestroom, restaurant and bar accessories, bedding sets, bath accessories and tableware",
    href: `${catalogueUrl}/objects/horeca-objects/`,
    alt: "Set of brass nesting bowls",
    ar: {
      title: "إكسسوارات الضيافة",
      items: "إكسسوارات لغرف النزلاء والمطاعم والبارات، وأطقم أسرّة وإكسسوارات حمّام وأدوات مائدة",
      alt: "مجموعة أوعية نحاسية متداخلة",
    },
  },
];

/**
 * Material collections with a page on this site, linked from /materials/ with
 * descriptive labels. Same order as `collections` in src/config/collections/.
 */
export const materialCollections: { label: string; href: string; ar: { label: string } }[] = [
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
    label: "BNT Selection: 3D concrete wall panels and decor",
    href: "/collections/bnt-selection/",
    ar: { label: "BNT Selection: ألواح جدران 3D وديكور خرساني" },
  },
  {
    label: "VC Selection: bollard and outdoor wall lights",
    href: "/collections/vc-selection/",
    ar: { label: "VC Selection: أعمدة إنارة وإضاءة جدارية خارجية" },
  },
];
