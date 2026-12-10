import type { Locale } from "@/i18n/config";
import type { FaqItem } from "@/lib/json-ld";

/** Confirmed facts the FAQ quotes, in the page's language. */
type Facts = {
  area: string;
  address: string | null;
  whatsapp: string;
  phone: string;
  email: string;
};

/**
 * Homepage text in English and Arabic. Every answer uses confirmed facts only.
 * Ranges and steps are in the same order as the images and links in home-view.tsx.
 */
const en = {
  eyebrow: "Commercial interiors in the UAE and the GCC",
  headline: ["Commercial furniture and interior materials", "for UAE and GCC projects"],
  intro: (countries: string) =>
    `Furniture, upholstery fabrics, leathers, lighting and floor coverings for hotels, restaurants and workplaces in the ${countries}, supplied to architects, interior designers, procurement teams and interior contractors.`,
  heroAlt:
    "Olive tree in a round concrete planter with an integrated light ring, in a modern courtyard",
  heroCaption: "From the BigTree lighting collection",
  sectorsHeading: "Furniture by project type",
  sectorsIntro:
    "Product ranges and specification guidance for hotel, restaurant and office projects.",
  taglineLabel: "What BigTree supplies",
  tagline: [
    "Furniture, fabrics and lighting",
    "for hotels, restaurants and offices,",
    "requested in one project enquiry.",
  ],
  rangesHeading: "Product ranges",
  rangesIntro: "Selected from the BigTree catalogue of furniture, materials and accessories.",
  ranges: [
    {
      title: "Furniture",
      items: "Seating, tables, fixtures, storage and outdoor furniture",
      alt: "Modular sofa with ribbed cushions in yellow, green and grey around a timber side unit",
    },
    {
      title: "Leathers",
      items: "Pure aniline, semi aniline, pigmented, printed and embossed",
      alt: "Yellow upholstery leather hide draped over a stepladder",
    },
    {
      title: "Upholstery and drapery fabrics",
      items: "Drapery, jacquard, chenille, bouclé, faux leather, plain and dobby weaves",
      alt: "Fanned upholstery fabric swatches in neutral, red, purple and navy tones",
    },
    {
      title: "Objects and accessories",
      items: "Decorative objects, HoReCa accessories, bed and bath, tableware",
      alt: "Black sculptural objects on a stone plinth against a timber wall",
    },
    {
      title: "Lighting",
      items: "Pendants, floor and table lamps, ceiling mounts, bollard, flood and in ground lights",
      alt: "Pendant light with a stacked ceramic and wood shade",
    },
    {
      title: "Floor coverings",
      items: "Rugs",
      alt: "Abstract green and white rug beneath a cream sofa on a polished concrete floor",
    },
  ],
  processHeading: "How project enquiries work",
  steps: [
    {
      title: "Share your project",
      body: "Tell us the project type, product categories, quantities, location and timeline. Product references and drawings help.",
    },
    {
      title: "Requirements review",
      body: "BigTree's team reviews your brief, confirms specifications and identifies suitable products and materials.",
    },
    {
      title: "Quotation and follow up",
      body: "We follow up with options and a project quotation. Pricing is always confirmed per project, never estimated online.",
    },
  ],
  resourcesHeading: "CAD, 3D and specification files",
  resourcesBody:
    "Designers and architects can request DWG, SKP, RFA and PDF specification files for design development.",
  resourcesCta: "Browse CAD and 3D resources",
  resourcesWhatsapp: "Request files on WhatsApp",
  cadWhatsappMessage: "Hello BigTree, I would like to request CAD and 3D files for a project.",
  faqHeading: "Questions about UAE and GCC projects",
  faq: (f: Facts): FaqItem[] => [
    {
      question: "What does BigTree supply for commercial projects in the UAE and GCC?",
      answer:
        "BigTree supplies commercial furniture, upholstery and drapery fabrics, leathers, lighting, floor coverings and decorative objects for hotel, restaurant and office projects in the United Arab Emirates and across the GCC.",
    },
    {
      question: "Which GCC countries and cities does BigTree serve?",
      answer: `BigTree serves projects across the GCC, including the ${f.area}.`,
    },
    {
      question: "Where is BigTree's office in the UAE?",
      answer: `BigTree's UAE office is at ${f.address}.`,
    },
    {
      question: "How do I request a quotation for a project in the UAE or GCC?",
      answer: `Send your project details on WhatsApp at ${f.whatsapp}, through the contact form at bigtree.ae/contact, by phone on ${f.phone} or by email to ${f.email}.`,
    },
    {
      question: "What information should a quotation request include?",
      answer:
        "The project type, product categories, product references if available, quantities, the project city and country, your requirements and the preferred delivery date.",
    },
    {
      question: "Are prices published on the website?",
      answer: "No. Pricing is confirmed per project in a quotation and is not published online.",
    },
    {
      question: "Who does BigTree work with?",
      answer:
        "Architects, interior designers, procurement teams and interior contractors working on hotel, restaurant and office projects in the UAE and across the GCC.",
    },
  ],
  finalHeading: "Planning a hotel, restaurant or office project?",
  finalBody:
    "Send your requirements and BigTree's team will follow up with options and a quotation.",
};

const ar: typeof en = {
  eyebrow: "التصميم الداخلي التجاري في الإمارات ودول الخليج",
  headline: ["أثاث تجاري وخامات داخلية", "لمشاريع الإمارات والخليج"],
  intro: (countries) =>
    `أثاث وأقمشة تنجيد وجلود وإضاءة وأغطية أرضيات للفنادق والمطاعم وأماكن العمل في ${countries}، نوفّرها للمهندسين المعماريين ومصممي الديكور الداخلي وفرق المشتريات ومقاولي التشطيبات الداخلية.`,
  heroAlt: "شجرة زيتون في حوض خرساني دائري بحلقة إضاءة مدمجة، في فناء عصري",
  heroCaption: "من مجموعة الإضاءة لدى BigTree",
  sectorsHeading: "الأثاث حسب نوع المشروع",
  sectorsIntro: "تشكيلات المنتجات وإرشادات المواصفات لمشاريع الفنادق والمطاعم والمكاتب.",
  taglineLabel: "ما توفره BigTree",
  tagline: ["أثاث وأقمشة وإضاءة", "للفنادق والمطاعم والمكاتب،", "في طلب واحد لمشروعك."],
  rangesHeading: "تشكيلات المنتجات",
  rangesIntro: "مختارة من كتالوج BigTree للأثاث والخامات والإكسسوارات.",
  ranges: [
    {
      title: "الأثاث",
      items: "المقاعد والطاولات والتجهيزات ووحدات التخزين والأثاث الخارجي",
      alt: "كنبة معيارية بوسائد مضلعة باللون الأصفر والأخضر والرمادي حول وحدة جانبية خشبية",
    },
    {
      title: "الجلود",
      items: "أنيلين خالص وشبه أنيلين ومصبوغ ومطبوع ومنقوش",
      alt: "جلد تنجيد أصفر ملقى على سلّم صغير",
    },
    {
      title: "أقمشة التنجيد والستائر",
      items: "أقمشة ستائر وجاكار وشنيل وبوكليه وجلد صناعي وأقمشة سادة ومنسوجات دوبي",
      alt: "عينات أقمشة تنجيد مفرودة بدرجات محايدة وبالأحمر والبنفسجي والكحلي",
    },
    {
      title: "القطع والإكسسوارات",
      items: "قطع ديكور وإكسسوارات لقطاع الضيافة ومستلزمات الأسرّة والحمّام وأدوات المائدة",
      alt: "قطع نحتية سوداء على قاعدة حجرية أمام جدار خشبي",
    },
    {
      title: "الإضاءة",
      items:
        "إضاءة معلقة ومصابيح أرضية ومكتبية وإضاءة سقفية وأعمدة إنارة وكشافات وإضاءة مدفونة في الأرض",
      alt: "مصباح معلق بغطاء متدرج من السيراميك والخشب",
    },
    {
      title: "أغطية الأرضيات",
      items: "السجاد",
      alt: "سجادة تجريدية بالأخضر والأبيض أسفل كنبة بلون كريمي على أرضية خرسانية مصقولة",
    },
  ],
  processHeading: "كيف تتم طلبات المشاريع",
  steps: [
    {
      title: "شاركنا مشروعك",
      body: "أخبرنا بنوع المشروع وفئات المنتجات والكميات والموقع والجدول الزمني. وتساعدنا مراجع المنتجات والمخططات.",
    },
    {
      title: "مراجعة المتطلبات",
      body: "يراجع فريق BigTree متطلباتك ويؤكد المواصفات ويحدد المنتجات والخامات المناسبة.",
    },
    {
      title: "عرض السعر والمتابعة",
      body: "نتابع معك بالخيارات وعرض سعر للمشروع. تُؤكَّد الأسعار دائماً لكل مشروع على حدة، ولا تُقدَّر عبر الإنترنت.",
    },
  ],
  resourcesHeading: "ملفات CAD و3D والمواصفات",
  resourcesBody:
    "يمكن للمصممين والمهندسين المعماريين طلب ملفات DWG وSKP وRFA ومواصفات PDF لتطوير التصاميم.",
  resourcesCta: "تصفّح موارد CAD و3D",
  resourcesWhatsapp: "اطلب الملفات عبر واتساب",
  cadWhatsappMessage: "مرحباً BigTree، أود طلب ملفات CAD و3D لمشروع.",
  faqHeading: "أسئلة حول مشاريع الإمارات ودول الخليج",
  faq: (f) => [
    {
      question: "ماذا توفر BigTree للمشاريع التجارية في الإمارات ودول الخليج؟",
      answer:
        "توفر BigTree الأثاث التجاري وأقمشة التنجيد والستائر والجلود والإضاءة وأغطية الأرضيات وقطع الديكور لمشاريع الفنادق والمطاعم والمكاتب في الإمارات العربية المتحدة ودول مجلس التعاون الخليجي.",
    },
    {
      question: "ما دول ومدن الخليج التي تخدمها BigTree؟",
      answer: `تخدم BigTree المشاريع في دول مجلس التعاون الخليجي، ومنها ${f.area}.`,
    },
    {
      question: "أين يقع مكتب BigTree في الإمارات؟",
      answer: `يقع مكتب BigTree في الإمارات في ${f.address}.`,
    },
    {
      question: "كيف أطلب عرض سعر لمشروع في الإمارات أو دول الخليج؟",
      answer: `أرسل تفاصيل مشروعك عبر واتساب على الرقم ${f.whatsapp}، أو من خلال نموذج التواصل على \u2066bigtree.ae/ar/contact\u2069، أو اتصل بنا على ${f.phone}، أو راسلنا على ${f.email}.`,
    },
    {
      question: "ما المعلومات التي يجب أن يتضمنها طلب عرض السعر؟",
      answer:
        "نوع المشروع وفئات المنتجات ومراجع المنتجات إن توفرت والكميات ومدينة المشروع ودولته ومتطلباتك وتاريخ التسليم المفضل.",
    },
    {
      question: "هل الأسعار منشورة على الموقع؟",
      answer: "لا. تُؤكَّد الأسعار لكل مشروع في عرض سعر، ولا تُنشر عبر الإنترنت.",
    },
    {
      question: "مع من تعمل BigTree؟",
      answer:
        "مع المهندسين المعماريين ومصممي الديكور الداخلي وفرق المشتريات ومقاولي التشطيبات الداخلية العاملين على مشاريع الفنادق والمطاعم والمكاتب في الإمارات ودول مجلس التعاون الخليجي.",
    },
  ],
  finalHeading: "تخطط لمشروع فندق أو مطعم أو مكتب؟",
  finalBody: "أرسل متطلباتك وسيتابع معك فريق BigTree بالخيارات وعرض سعر.",
};

export const homeCopy: Record<Locale, typeof en> = { en, ar };
