/**
 * Social share images (Open Graph and Twitter cards), 1200x630, in
 * public/images/og/. Keyed by the page's English path; the Arabic page uses the
 * same image (the images carry no text) with the Arabic alt text. Pages without
 * an entry use the site image under "/".
 */
export const shareImages: Record<string, { file: string; alt: string; ar: { alt: string } }> = {
  "/": {
    file: "/images/og/bigtree.png",
    alt: "BigTree logo on the BigTree brand background",
    ar: { alt: "شعار BigTree على خلفية بألوان العلامة التجارية" },
  },
  "/commercial-furniture/": {
    file: "/images/og/commercial-furniture.jpg",
    alt: "Modular sofa with ribbed cushions in yellow, green and grey from the BigTree commercial furniture collection",
    ar: {
      alt: "كنبة معيارية بوسائد مضلعة باللون الأصفر والأخضر والرمادي من مجموعة الأثاث التجاري لدى BigTree",
    },
  },
  "/commercial-furniture/hotel-furniture-uae/": {
    file: "/images/og/hotel-furniture.jpg",
    alt: "Blue upholstered sofa in a dark panelled interior, from the BigTree catalogue",
    ar: { alt: "كنبة منجدة زرقاء في مساحة داخلية بألواح خشبية داكنة، من كتالوج BigTree" },
  },
  "/commercial-furniture/restaurant-seating-uae/": {
    file: "/images/og/restaurant-seating.jpg",
    alt: "Dining armchair, café table and bar stool from the BigTree catalogue",
    ar: { alt: "كرسي طعام بذراعين وطاولة مقهى وكرسي بار من كتالوج BigTree" },
  },
  "/commercial-furniture/office-furniture-uae/": {
    file: "/images/og/office-furniture.jpg",
    alt: "Desk with a dark top on slim black legs, from the BigTree catalogue",
    ar: { alt: "مكتب بسطح داكن على أرجل سوداء رفيعة، من كتالوج BigTree" },
  },
  "/materials/": {
    file: "/images/og/materials.jpg",
    alt: "Blue upholstered sofa in a dark panelled interior, from the BigTree fabrics collection",
    ar: {
      alt: "كنبة منجدة زرقاء في مساحة داخلية بألواح خشبية داكنة، من مجموعة الأقمشة لدى BigTree",
    },
  },
  "/collections/": {
    file: "/images/og/ap-selection.jpg",
    alt: "Warm grey bathroom with a built-in bathtub and a wall-hung countertop, from the BigTree catalogue",
    ar: { alt: "حمّام بلون رمادي دافئ مع حوض استحمام مدمج وسطح معلّق، من كتالوج BigTree" },
  },
  "/collections/ap-selection/": {
    file: "/images/og/ap-selection.jpg",
    alt: "Warm grey bathroom with a built-in bathtub and a wall-hung countertop, from the AP Selection",
    ar: { alt: "حمّام بلون رمادي دافئ مع حوض استحمام مدمج وسطح معلّق، من AP Selection" },
  },
  "/collections/az-selection/": {
    file: "/images/og/az-selection.jpg",
    alt: "Fitting room with floor-length deep red curtains and a lit mirror, from the AZ Selection",
    ar: { alt: "غرفة قياس بستائر حمراء داكنة تصل إلى الأرض ومرآة مضاءة، من AZ Selection" },
  },
  "/collections/dd-selection/": {
    file: "/images/og/dd-selection.jpg",
    alt: "Lounge with a cream modular sofa and a round wooden coffee table, from the DD Selection",
    ar: { alt: "صالة بكنبة معيارية كريمية وطاولة قهوة خشبية دائرية، من DD Selection" },
  },
  "/collections/dk-selection/": {
    file: "/images/og/dk-selection.jpg",
    alt: "Living room with patterned sheer curtains and a taupe corner sofa, from the DK Selection",
    ar: { alt: "غرفة معيشة بستائر شفافة منقوشة وكنبة زاوية بلون رمادي بني، من DK Selection" },
  },
  "/collections/bnt-selection/": {
    file: "/images/og/bnt-selection.jpg",
    alt: "White wall of hexagonal concrete tiles with a black chair, from the BNT Selection",
    ar: { alt: "جدار أبيض من بلاط خرساني سداسي الشكل وكرسي أسود، من BNT Selection" },
  },
  "/collections/stlz-selection/": {
    file: "/images/og/stlz-selection.jpg",
    alt: "Folds of dark red leather with a woven-look embossed pattern, from the STLZ Selection",
    ar: { alt: "طيّات من جلد أحمر داكن بنقشة بارزة بمظهر منسوج، من STLZ Selection" },
  },
  "/collections/ldp-selection/": {
    file: "/images/og/ldp-selection.jpg",
    alt: "Lounge with dark leather sofas on a teal cherry blossom rug, from the LDP Selection",
    ar: { alt: "صالة بكنبات جلدية داكنة على سجادة بلون أزرق مخضر بأزهار الكرز، من LDP Selection" },
  },
  "/collections/kan-selection/": {
    file: "/images/og/kan-selection.jpg",
    alt: "Sofa against an olive fabric wallcovering with white cranes and lotus flowers, from the KAN Selection",
    ar: { alt: "كنبة أمام غطاء جدران قماشي زيتوني بطيور كركي بيضاء وزهور لوتس، من KAN Selection" },
  },
  "/collections/vc-selection/": {
    file: "/images/og/vc-selection.jpg",
    alt: "Two slim grey bollard lights in front of a timber-clad entrance, from the VC Selection",
    ar: { alt: "عمودا إنارة رماديان نحيفان أمام مدخل مكسو بالخشب، من VC Selection" },
  },
  "/resources/cad-3d-models/": {
    file: "/images/og/cad-3d-models.jpg",
    alt: "Desk with a grey top on black steel legs, from the BigTree furniture catalogue",
    ar: { alt: "مكتب بسطح رمادي على أرجل من الفولاذ الأسود، من كتالوج الأثاث لدى BigTree" },
  },
  "/insights/": {
    file: "/images/og/insights.jpg",
    alt: "Fanned upholstery fabric swatches from the BigTree catalogue",
    ar: { alt: "عينات أقمشة تنجيد مفرودة من كتالوج BigTree" },
  },
  "/insights/what-is-ffe/": {
    file: "/images/og/what-is-ffe.jpg",
    alt: "Lounge with a cream modular sofa and a round wooden coffee table, from the BigTree catalogue",
    ar: { alt: "صالة بكنبة معيارية كريمية وطاولة قهوة خشبية دائرية، من كتالوج BigTree" },
  },
  "/insights/how-to-brief-a-project-quotation/": {
    file: "/images/og/how-to-brief-a-project-quotation.jpg",
    alt: "Modular sofa with ribbed cushions in yellow, green and grey, from the BigTree furniture collection",
    ar: {
      alt: "كنبة معيارية بوسائد مضلعة باللون الأصفر والأخضر والرمادي، من مجموعة الأثاث لدى BigTree",
    },
  },
  "/insights/upholstery-fabric-and-leather-types/": {
    file: "/images/og/upholstery-fabric-and-leather-types.jpg",
    alt: "Fanned upholstery fabric swatches in neutral, red, purple and navy tones",
    ar: { alt: "عينات أقمشة تنجيد مفرودة بدرجات محايدة وبالأحمر والبنفسجي والكحلي" },
  },
  "/insights/outdoor-furniture-and-lighting/": {
    file: "/images/og/outdoor-furniture-and-lighting.jpg",
    alt: "Olive tree in a concrete planter with an integrated light ring, from the BigTree lighting collection",
    ar: { alt: "شجرة زيتون في حوض خرساني بحلقة إضاءة مدمجة، من مجموعة الإضاءة لدى BigTree" },
  },
  "/insights/outdoor-furniture-materials/": {
    file: "/images/og/outdoor-furniture-materials.jpg",
    alt: "Rope-weave armchair with grey cushions on a timber deck, from the BigTree outdoor furniture collection",
    ar: {
      alt: "كرسي بذراعين منسوج بالحبال بوسائد رمادية على أرضية خشبية، من مجموعة الأثاث الخارجي لدى BigTree",
    },
  },
};
