import { collections } from "@/config/collections";
import { articles } from "@/config/insights";
import { sectors } from "@/config/sectors";
import { splitLocale } from "@/i18n/config";

/**
 * Registry of indexable pages: the single source for each page's title and
 * meta description, and for the generated sitemap.xml.
 *
 * Add a page here when it ships with real content. Never list unbuilt, thin,
 * private or noindex pages. Full titles (including the " | BigTree UAE" suffix
 * the layout adds to every page except the homepage) stay within 60 characters
 * and descriptions within 70 to 160, enforced by tests.
 */
export type PageEntry = {
  /** English path. The Arabic page is the same path under /ar/. */
  path: string;
  title: string;
  description: string;
  /** Arabic title and description, under the same length limits. */
  ar?: { title: string; description: string };
};

export const pages = {
  home: {
    path: "/",
    // The layout's title template does not apply to the root page, so the brand is written out.
    title: "Commercial Furniture & Interior Products UAE | BigTree UAE",
    description:
      "Commercial furniture, fabrics, leathers, lighting and rugs for hotel, restaurant and office projects in the UAE and across the GCC. Request a quotation.",
    ar: {
      title: "أثاث تجاري ومنتجات داخلية في الإمارات | BigTree UAE",
      description:
        "أثاث تجاري وأقمشة وجلود وإضاءة وسجاد لمشاريع الفنادق والمطاعم والمكاتب في الإمارات ودول الخليج. اطلب عرض سعر لمشروعك.",
    },
  },
  commercialFurniture: {
    path: "/commercial-furniture/",
    title: "Commercial Furniture in the UAE & GCC",
    description:
      "Sofas, chairs, tables, storage, bedroom, outdoor and games furniture for hotel, restaurant and office projects in the UAE and GCC. Request a quotation.",
    ar: {
      title: "الأثاث التجاري في الإمارات والخليج",
      description:
        "كنب وكراسي وطاولات ووحدات تخزين وأثاث غرف نوم وأثاث خارجي لمشاريع الفنادق والمطاعم والمكاتب في الإمارات والخليج. اطلب عرض سعر.",
    },
  },
  materials: {
    path: "/materials/",
    title: "Fabrics, Leathers & Lighting in the UAE & GCC",
    description:
      "Upholstery and drapery fabrics, leathers, trimmings, wallcoverings, lighting, rugs and objects for hotel, restaurant and office projects in the UAE and GCC.",
    ar: {
      title: "الأقمشة والجلود والإضاءة في الإمارات والخليج",
      description:
        "أقمشة تنجيد وستائر وجلود وإكسسوارات تنجيد وأغطية جدران وإضاءة وسجاد وقطع ديكور لمشاريع الفنادق والمطاعم والمكاتب في الإمارات والخليج.",
    },
  },
  collections: {
    path: "/collections/",
    title: "Collections from the BigTree Catalogue",
    description:
      "Collections from the BigTree catalogue with sample products, for hotel, restaurant, office and residential projects in the UAE and GCC. Request a quotation.",
    ar: {
      title: "مجموعات من كتالوج BigTree",
      description:
        "مجموعات من كتالوج BigTree مع نماذج من منتجاتها، لمشاريع الفنادق والمطاعم والمكاتب والمنازل في الإمارات ودول الخليج. اطلب عرض سعر.",
    },
  },
  cad: {
    path: "/resources/cad-3d-models/",
    title: "CAD & 3D Files: DWG, SketchUp & Revit",
    description:
      "Request DWG drawings, SketchUp models, Revit families and PDF specification sheets for BigTree furniture and products. Our sales team emails the files.",
    ar: {
      title: "ملفات CAD و3D بصيغ DWG وSketchUp وRevit",
      description:
        "اطلب رسومات DWG ونماذج SketchUp وعائلات Revit ومواصفات PDF لأثاث ومنتجات BigTree، ويرسل فريق المبيعات الملفات عبر البريد الإلكتروني.",
    },
  },
  insights: {
    path: "/insights/",
    title: "Insights: Commercial Interiors Guides",
    description:
      "Practical guides for specifying furniture, fabrics, leathers and lighting for hotel, restaurant and office projects in the UAE and across the GCC.",
    ar: {
      title: "مقالات وأدلة للتصميم الداخلي التجاري",
      description:
        "أدلة عملية لاختيار الأثاث والأقمشة والجلود والإضاءة لمشاريع الفنادق والمطاعم والمكاتب في الإمارات ودول مجلس التعاون الخليجي.",
    },
  },
  estimator: {
    path: "/project-estimator/",
    title: "Project Furniture Estimator for UAE & GCC",
    description:
      "Estimate the furniture budget for café, restaurant, hotel and office projects in the UAE and GCC. Choose the industry, quantity and style.",
    ar: {
      title: "تقدير ميزانية الأثاث في الإمارات والخليج",
      description:
        "قدّر ميزانية الأثاث لمشاريع المقاهي والمطاعم والفنادق والمكاتب في الإمارات والخليج باختيار نوع المشروع والكمية والطراز.",
    },
  },
  contact: {
    path: "/contact/",
    title: "Contact Us for UAE & GCC Project Quotations",
    description:
      "Contact BigTree UAE in Business Bay, Dubai by WhatsApp, phone or email, or send your project details for a furniture, fabrics and lighting quotation.",
    ar: {
      title: "اتصل بنا لطلب عروض أسعار المشاريع",
      description:
        "تواصل مع BigTree الإمارات في الخليج التجاري، دبي عبر واتساب أو الهاتف أو البريد، أو أرسل تفاصيل مشروعك لطلب عرض سعر للأثاث والأقمشة والإضاءة.",
    },
  },
} satisfies Record<string, PageEntry>;

/** Every indexable page, project type, collection and Insights article pages included. */
export const indexablePages: PageEntry[] = [
  ...Object.values(pages),
  ...[...sectors, ...collections].map(({ path, title, description, ar }) => ({
    path,
    title,
    description,
    ar: { title: ar.title, description: ar.description },
  })),
  ...articles,
];

/**
 * True when an internal path has a published page. Links to pages that are not
 * built yet are hidden or rendered as plain text, so the live site has no 404 links.
 * Adding a page to the registry above switches its links on everywhere.
 */
export function isLive(href: string): boolean {
  const { path } = splitLocale(href);
  return indexablePages.some((page) => page.path === path);
}
