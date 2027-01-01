import { catalogueUrl } from "@/config/catalogue";
import { site } from "@/config/site";
import type { Collection } from "./index";

const product = (slug: string) => `${site.groupWebsite}/product/${slug}/`;

const allProducts = `${site.groupWebsite}/selection/vc-selection/`;

const outdoorLighting = `${catalogueUrl}/outdoor-2/lighting-outdoor-2`;

/**
 * VC Selection: outdoor and architectural lights. Every fact comes from the
 * collection's products in the BigTree catalogue (bigtree-group.com,
 * selection "vc-selection"), January 2027: 280 products, of which 249 have a
 * listed type. The other 31 have no type (they are finish options) and are
 * left out of the counts and samples. Products are named by model code, so
 * sample titles put the family first (the family is the product's child
 * "collection" term). Type, size, composition, colour and features are
 * structured attributes; there are no descriptions. The catalogue lists no IP
 * rating, voltage, wattage, lumens, colour temperature or dimming, so the page
 * never states them and lists them under "Confirm before ordering".
 */
export const vcSelection: Collection = {
  key: "vc-selection",
  name: "VC Selection",
  path: "/collections/vc-selection/",
  title: "Bollard & Outdoor Wall Lights: VC Selection",
  description:
    "Bollard lights, outdoor wall lights, flood and in-ground lights and rechargeable table lamps from the VC Selection, for UAE hotel and restaurant projects.",
  summary:
    "Bollard lights, outdoor wall lights, flood and in-ground lights, ceiling mounts and rechargeable table lamps with aluminium bodies, listed for indoor and outdoor use.",
  categories: "Outdoor lighting",
  headline: "Bollard lights and outdoor wall lights: VC Selection",
  intro:
    "Bollard lights, outdoor wall lights, flood and in-ground lights, ceiling mounts and cordless rechargeable table lamps from the BigTree catalogue, with aluminium bodies and glass, polycarbonate or acrylic diffusers, listed for indoor and outdoor use in hotel, restaurant and residential projects.",
  heroAlt:
    "Two slim grey bollard lights among shrubs beside a path, in front of a timber-clad entrance with a canopy",
  facts: [
    {
      title: "Product types",
      body: "249 lights with a listed type: 69 flood lights, 65 bollard lights, 58 wall lights, 29 rechargeable table lamps, 15 ceiling mounts, 10 in-ground lights, 2 ceiling or wall lights and 1 outline light",
    },
    {
      title: "Materials",
      body: "Aluminium bodies, some die-cast. Where a diffuser is listed, it is tempered glass, clear glass, polycarbonate or PMMA (acrylic). Each product page lists its composition.",
    },
    {
      title: "Sizes",
      body: "Bollards from 176 to 1,400 mm tall, most between 350 and 1,000 mm, plus two 2,300 mm posts. Rechargeable table lamps from 180 to 500 mm tall. Each product page lists the dimensions in millimetres.",
    },
    {
      title: "Colours",
      body: "Most lights are listed in grey, some in black, and a few in brown, white or mixed colours. The rechargeable lamps have no colour listed: check the finish on each product page.",
    },
    {
      title: "Use and projects",
      body: "Every light is listed for indoor and outdoor use in contract, hospitality and residential projects. Technical data is not listed: see \u201cConfirm before ordering\u201d below.",
    },
  ],
  types: [
    {
      title: "Bollard lights",
      body: "Posts that light paths, entrances and the edges of planted areas, from slim square and round columns to posts topped with a glass lantern.",
    },
    {
      title: "Outdoor wall lights",
      body: "Wall-mounted lights for entrances, terraces and facades, from glass box lanterns to compact geometric designs, in aluminium with glass or polycarbonate diffusers.",
    },
    {
      title: "Flood lights",
      body: "Round and linear flood lights in aluminium, some on mounting brackets or ground spikes, and multi-head pole assemblies from 4 to 6 m tall.",
    },
    {
      title: "In-ground lights",
      body: "Recessed round, square and linear lights in aluminium or die-cast aluminium with tempered glass. Each product page lists the cut-out size.",
    },
    {
      title: "Rechargeable table lamps",
      body: "Cordless table lamps from 180 to 500 mm tall for outdoor tables and terraces, most in die-cast aluminium and polycarbonate.",
    },
    {
      title: "Ceiling mounts",
      body: "Round and square ceiling lights, mostly aluminium with polycarbonate diffusers, for covered areas such as canopies and porches.",
    },
  ],
  projects: [
    {
      title: "Hotels and resorts",
      body: "Bollards along driveways, entrances and garden paths, wall lights beside entrances and on terraces, and flood and in-ground lights for facades and trees.",
    },
    {
      title: "Restaurants and cafés",
      body: "Wall lights for terraces and entrances, and rechargeable table lamps for outdoor tables.",
    },
    {
      title: "Offices and residences",
      body: "Entrance, courtyard and landscape lighting for office buildings and residential developments.",
    },
  ],
  specify: {
    steps: [
      {
        title: "Map the areas",
        body: "Mark the paths, entrances, facades, trees and tables to light on a site plan, and note where power is available.",
      },
      {
        title: "Choose type and size",
        body: "Pick the light type for each area, then the bollard height or wall light size from the dimensions on each product page.",
      },
      {
        title: "Match the finish",
        body: "Check the listed colour and diffuser, glass, polycarbonate or PMMA, against your design.",
      },
      {
        title: "Send your list",
        body: "Send the product codes, such as V1502-850, the quantity for each area and the project location for a quotation.",
      },
    ],
    confirmIntro:
      "The catalogue does not list these details for VC Selection lights. Confirm them with BigTree for each product before you order:",
    confirm: [
      "IP rating",
      "Voltage",
      "Wattage",
      "Lumens",
      "Colour temperature",
      "Dimming",
      "Finish for coastal sites",
    ],
  },
  samples: [
    {
      key: "taccia",
      title: "Taccia V1502-850",
      items: "Slim rectangular bollard light, 850 mm tall, aluminium with tempered glass, grey",
      href: product("taccia-850"),
      alt: "Slim grey rectangular bollard light with a light opening near the top",
      ar: {
        title: "Taccia V1502-850",
        items: "عمود إنارة مستطيل نحيف بارتفاع 850 مم، من الألومنيوم والزجاج المقسّى، رمادي",
        alt: "عمود إنارة مستطيل نحيف رمادي بفتحة ضوء قرب أعلاه",
      },
    },
    {
      key: "mekko",
      title: "Mekko V50403-900",
      items:
        "Bollard light topped with a glass lantern, 900 mm tall, aluminium with tempered glass, grey",
      href: product("mekko-900"),
      alt: "Grey post bollard light topped with a square glass lantern holding a bulb",
      ar: {
        title: "Mekko V50403-900",
        items: "عمود إنارة يعلوه فانوس زجاجي بارتفاع 900 مم، من الألومنيوم والزجاج المقسّى، رمادي",
        alt: "عمود إنارة رمادي يعلوه فانوس زجاجي مربع بداخله مصباح",
      },
    },
    {
      key: "chain",
      title: "Chain V50501",
      items: "Glass box lantern wall light, 260 mm tall, aluminium with tempered glass, grey",
      href: product("chain-v50501"),
      alt: "Dark grey wall lantern with a clear glass box around a filament-style bulb",
      ar: {
        title: "Chain V50501",
        items:
          "مصباح جداري على شكل فانوس زجاجي بارتفاع 260 مم، من الألومنيوم والزجاج المقسّى، رمادي",
        alt: "فانوس جداري رمادي داكن بصندوق زجاجي شفاف حول مصباح بشكل الفتيل",
      },
    },
    {
      key: "marvel",
      title: "Marvel-T2 V1602-GU10",
      items: "Angular wall light, 210 mm tall, die-cast aluminium with clear glass, grey",
      href: product("marvel-t2-gu10"),
      alt: "Grey angular wall light with faceted sides and a round lens underneath",
      ar: {
        title: "Marvel-T2 V1602-GU10",
        items:
          "مصباح جداري بزوايا حادة بارتفاع 210 مم، من الألومنيوم المصبوب والزجاج الشفاف، رمادي",
        alt: "مصباح جداري رمادي بجوانب مضلعة وعدسة دائرية في أسفله",
      },
    },
    {
      key: "fob",
      title: "Fob V11158",
      items: "Round flood light on a mounting bracket, 180 mm across, aluminium, grey",
      href: product("fob-v11158"),
      alt: "Round grey flood light with a cluster of lenses, on a mounting bracket",
      ar: {
        title: "Fob V11158",
        items: "كشاف دائري على حامل تثبيت بقطر 180 مم، من الألومنيوم، رمادي",
        alt: "كشاف دائري رمادي بمجموعة من العدسات، على حامل تثبيت",
      },
    },
    {
      key: "pop",
      title: "Pop V51102",
      items: "Cordless rechargeable table lamp, 230 mm tall, aluminium",
      href: product("pop"),
      alt: "Slim sage grey cordless table lamp beside its round charging base",
      ar: {
        title: "Pop V51102",
        items: "مصباح طاولة لاسلكي قابل لإعادة الشحن بارتفاع 230 مم، من الألومنيوم",
        alt: "مصباح طاولة لاسلكي نحيف بلون رمادي مخضر بجانب قاعدة الشحن الدائرية",
      },
    },
  ],
  catalogueHref: allProducts,
  more: [
    {
      label: "All VC Selection products",
      href: allProducts,
      ar: { label: "جميع منتجات VC Selection" },
    },
    {
      label: "Bollard lights",
      href: `${outdoorLighting}/bollard-lights-lighting-outdoor-2/`,
      ar: { label: "أعمدة الإنارة" },
    },
    {
      label: "Outdoor wall lights",
      href: `${outdoorLighting}/wall-lights-lighting-outdoor-2/`,
      ar: { label: "الإضاءة الجدارية الخارجية" },
    },
    {
      label: "Rechargeable lights",
      href: `${outdoorLighting}/rechargeable-lights-lighting-outdoor-2/`,
      ar: { label: "الإضاءة القابلة لإعادة الشحن" },
    },
    {
      label: "Outdoor lighting",
      href: `${outdoorLighting}/`,
      ar: { label: "الإضاءة الخارجية" },
    },
  ],
  related: [
    {
      label: "Outdoor furniture materials for GCC hotels",
      href: "/insights/outdoor-furniture-materials/",
      ar: { label: "خامات الأثاث الخارجي لفنادق الخليج" },
    },
    {
      label: "Planning outdoor furniture and lighting for hospitality projects",
      href: "/insights/outdoor-furniture-and-lighting/",
      ar: { label: "تخطيط الأثاث والإضاءة الخارجية لمشاريع الضيافة" },
    },
    {
      label: "LDP Selection: outdoor and indoor rugs",
      href: "/collections/ldp-selection/",
      ar: { label: "LDP Selection: سجاد خارجي وداخلي" },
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
  ],
  faq: [
    {
      question: "What is the VC Selection?",
      answer:
        "A collection of outdoor and architectural lights in the BigTree catalogue: bollard lights, outdoor wall lights, flood and in-ground lights, ceiling mounts and rechargeable table lamps, with aluminium bodies.",
    },
    {
      question: "What sizes are the VC Selection bollard lights?",
      answer:
        "The catalogue lists 65 bollard lights from 176 to 1,400 mm tall, most between 350 and 1,000 mm, plus two 2,300 mm posts. Several designs come in more than one height, such as Taccia at 350 and 850 mm.",
    },
    {
      question: "What IP rating do VC Selection lights have?",
      answer:
        "The catalogue does not list IP ratings for VC Selection lights. Confirm the IP rating, voltage, wattage, lumens, colour temperature, dimming and the finish for coastal sites with BigTree for each product before you order.",
    },
    {
      question: "Do the rechargeable table lamps need a power point at the table?",
      answer:
        "No: they are cordless lamps listed as rechargeable, for tables and terraces without a nearby power point. The catalogue does not list battery runtime or charging details, so ask BigTree for them.",
    },
    {
      question: "Where can I see every VC Selection light?",
      answer:
        "This page shows a sample. Every VC Selection product is in the BigTree catalogue on bigtree-group.com. Products are named by model code within each family, such as Taccia V1502-850: note the code for your enquiry.",
    },
    {
      question: "How do I get a price?",
      answer:
        "Prices are confirmed per project in a quotation: send the product codes, quantities for each area and the project location by WhatsApp or through the contact form.",
    },
  ],
  ar: {
    title: "أعمدة إنارة وإضاءة جدارية خارجية: VC Selection",
    description:
      "أعمدة إنارة وإضاءة جدارية خارجية وكشافات وإضاءة مدفونة ومصابيح طاولة قابلة لإعادة الشحن ضمن VC Selection، لمشاريع الفنادق والمطاعم في الإمارات.",
    summary:
      "أعمدة إنارة وإضاءة جدارية خارجية وكشافات وإضاءة مدفونة وإضاءة سقفية ومصابيح طاولة قابلة لإعادة الشحن بهياكل من الألومنيوم، مُدرجة للاستخدام الداخلي والخارجي.",
    categories: "الإضاءة الخارجية",
    headline: "أعمدة الإنارة والإضاءة الجدارية الخارجية: VC Selection",
    intro:
      "أعمدة إنارة وإضاءة جدارية خارجية وكشافات وإضاءة مدفونة وإضاءة سقفية ومصابيح طاولة لاسلكية قابلة لإعادة الشحن من كتالوج BigTree، بهياكل من الألومنيوم وناشرات ضوء من الزجاج أو البولي كربونات أو الأكريليك، مُدرجة للاستخدام الداخلي والخارجي في مشاريع الفنادق والمطاعم والمشاريع السكنية.",
    heroAlt: "عمودا إنارة رماديان نحيفان بين الشجيرات بجانب ممر، أمام مدخل مكسو بالخشب تعلوه مظلة",
    facts: [
      {
        title: "أنواع المنتجات",
        body: "249 منتج إضاءة بنوع مُدرج: 69 كشافًا و65 عمود إنارة و58 مصباحًا جداريًا و29 مصباح طاولة قابلًا لإعادة الشحن و15 وحدة إضاءة سقفية و10 وحدات إضاءة مدفونة ووحدتان للسقف أو الجدار ووحدة إضاءة محيطية واحدة",
      },
      {
        title: "الخامات",
        body: "هياكل من الألومنيوم، بعضها مصبوب. وحيث يُذكر ناشر الضوء، فهو من الزجاج المقسّى أو الزجاج الشفاف أو البولي كربونات أو PMMA (الأكريليك). وتذكر صفحة كل منتج تركيبه.",
      },
      {
        title: "المقاسات",
        body: "أعمدة إنارة بارتفاع من 176 إلى 1,400 مم، معظمها بين 350 و1,000 مم، إضافة إلى عمودين بارتفاع 2,300 مم. ومصابيح طاولة قابلة لإعادة الشحن بارتفاع من 180 إلى 500 مم. وتذكر صفحة كل منتج أبعاده بالمليمتر.",
      },
      {
        title: "الألوان",
        body: "معظم وحدات الإضاءة مُدرجة باللون الرمادي، وبعضها بالأسود، وقليل منها بالبني أو الأبيض أو بألوان متعددة. ولا يُذكر لون للمصابيح القابلة لإعادة الشحن، فتحقق من اللمسة النهائية في صفحة كل منتج.",
      },
      {
        title: "الاستخدام والمشاريع",
        body: "جميع وحدات الإضاءة مُدرجة للاستخدام الداخلي والخارجي في المشاريع التجارية والفندقية والسكنية. ولا تُذكر البيانات الفنية: راجع قسم \u201cتأكد من هذه التفاصيل قبل الطلب\u201d أدناه.",
      },
    ],
    types: [
      {
        title: "أعمدة الإنارة",
        body: "أعمدة تضيء الممرات والمداخل وحواف المساحات المزروعة، من أعمدة مربعة ومستديرة نحيفة إلى أعمدة يعلوها فانوس زجاجي.",
      },
      {
        title: "الإضاءة الجدارية الخارجية",
        body: "وحدات إضاءة تُثبّت على الجدران للمداخل والتراسات والواجهات، من الفوانيس الزجاجية إلى التصاميم الهندسية المدمجة، من الألومنيوم مع ناشرات من الزجاج أو البولي كربونات.",
      },
      {
        title: "الكشافات",
        body: "كشافات دائرية وطولية من الألومنيوم، بعضها على حوامل تثبيت أو أوتاد أرضية، ومجموعات أعمدة متعددة الرؤوس بارتفاع من 4 إلى 6 أمتار.",
      },
      {
        title: "الإضاءة المدفونة",
        body: "وحدات إضاءة غائرة دائرية ومربعة وطولية من الألومنيوم أو الألومنيوم المصبوب مع الزجاج المقسّى. وتذكر صفحة كل منتج مقاس فتحة التركيب.",
      },
      {
        title: "مصابيح الطاولة القابلة لإعادة الشحن",
        body: "مصابيح طاولة لاسلكية بارتفاع من 180 إلى 500 مم للطاولات الخارجية والتراسات، معظمها من الألومنيوم المصبوب والبولي كربونات.",
      },
      {
        title: "الإضاءة السقفية",
        body: "وحدات إضاءة سقفية دائرية ومربعة، معظمها من الألومنيوم مع ناشرات من البولي كربونات، للمساحات المسقوفة مثل المظلات والشرفات المغطاة.",
      },
    ],
    projects: [
      {
        title: "الفنادق والمنتجعات",
        body: "أعمدة إنارة على طول الطرق والمداخل وممرات الحدائق، وإضاءة جدارية بجانب المداخل وعلى التراسات، وكشافات وإضاءة مدفونة للواجهات والأشجار.",
      },
      {
        title: "المطاعم والمقاهي",
        body: "إضاءة جدارية للتراسات والمداخل، ومصابيح طاولة قابلة لإعادة الشحن للطاولات الخارجية.",
      },
      {
        title: "المكاتب والمشاريع السكنية",
        body: "إضاءة للمداخل والساحات والمساحات الخضراء في المباني المكتبية والمشاريع السكنية.",
      },
    ],
    specify: {
      steps: [
        {
          title: "حدد المساحات",
          body: "حدد على مخطط الموقع الممرات والمداخل والواجهات والأشجار والطاولات المراد إضاءتها، ودوّن أماكن توفر الكهرباء.",
        },
        {
          title: "اختر النوع والمقاس",
          body: "اختر نوع الإضاءة لكل مساحة، ثم ارتفاع عمود الإنارة أو مقاس المصباح الجداري من الأبعاد في صفحة كل منتج.",
        },
        {
          title: "طابق اللمسة النهائية",
          body: "قارن اللون المُدرج وناشر الضوء، سواء كان زجاجًا أو بولي كربونات أو PMMA، بتصميمك.",
        },
        {
          title: "أرسل قائمتك",
          body: "أرسل رموز المنتجات، مثل V1502-850، والكمية لكل مساحة وموقع المشروع للحصول على عرض سعر.",
        },
      ],
      confirmIntro:
        "لا يذكر الكتالوج هذه التفاصيل لوحدات إضاءة VC Selection. تأكد منها مع BigTree لكل منتج قبل الطلب:",
      confirm: [
        "درجة الحماية IP",
        "الجهد الكهربائي",
        "القدرة بالواط",
        "شدة الإضاءة باللومن",
        "درجة حرارة اللون",
        "إمكانية التعتيم",
        "ملاءمة اللمسة النهائية للمواقع الساحلية",
      ],
    },
    faq: [
      {
        question: "ما هي مجموعة VC Selection؟",
        answer:
          "مجموعة من وحدات الإضاءة الخارجية والمعمارية في كتالوج BigTree: أعمدة إنارة وإضاءة جدارية خارجية وكشافات وإضاءة مدفونة وإضاءة سقفية ومصابيح طاولة قابلة لإعادة الشحن، بهياكل من الألومنيوم.",
      },
      {
        question: "ما مقاسات أعمدة الإنارة في VC Selection؟",
        answer:
          "يُدرج الكتالوج 65 عمود إنارة بارتفاع من 176 إلى 1,400 مم، معظمها بين 350 و1,000 مم، إضافة إلى عمودين بارتفاع 2,300 مم. وتتوفر عدة تصاميم بأكثر من ارتفاع، مثل Taccia بارتفاع 350 و850 مم.",
      },
      {
        question: "ما درجة الحماية IP لوحدات إضاءة VC Selection؟",
        answer:
          "لا يذكر الكتالوج درجات الحماية IP لوحدات إضاءة VC Selection. تأكد من درجة الحماية IP والجهد الكهربائي والقدرة بالواط وشدة الإضاءة باللومن ودرجة حرارة اللون وإمكانية التعتيم وملاءمة اللمسة النهائية للمواقع الساحلية مع BigTree لكل منتج قبل الطلب.",
      },
      {
        question: "هل تحتاج مصابيح الطاولة القابلة لإعادة الشحن إلى مقبس كهرباء عند الطاولة؟",
        answer:
          "لا، فهي مصابيح لاسلكية مُدرجة كقابلة لإعادة الشحن، للطاولات والتراسات التي لا يتوفر بقربها مقبس كهرباء. ولا يذكر الكتالوج مدة تشغيل البطارية أو تفاصيل الشحن، لذا اسأل BigTree عنها.",
      },
      {
        question: "أين أجد جميع وحدات إضاءة VC Selection؟",
        answer:
          "تعرض هذه الصفحة نماذج فقط. وتجد جميع منتجات VC Selection في كتالوج BigTree على bigtree-group.com. وتُسمّى المنتجات برمز الطراز ضمن كل عائلة، مثل Taccia V1502-850، فدوّن الرمز لإرفاقه بطلبك.",
      },
      {
        question: "كيف أحصل على السعر؟",
        answer:
          "تُحدَّد الأسعار لكل مشروع في عرض سعر: أرسل رموز المنتجات والكميات لكل مساحة وموقع المشروع عبر واتساب أو نموذج التواصل.",
      },
    ],
  },
};
