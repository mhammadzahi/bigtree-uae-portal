import { articles } from "@/config/insights";
import { sectors } from "@/config/sectors";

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
  path: string;
  title: string;
  description: string;
};

export const pages = {
  home: {
    path: "/",
    // The layout's title template does not apply to the root page, so the brand is written out.
    title: "Commercial Furniture & Interior Products UAE | BigTree UAE",
    description:
      "Commercial furniture, fabrics, leathers, lighting and rugs for hotel, restaurant and office projects in the UAE and across the GCC. Request a quotation.",
  },
  commercialFurniture: {
    path: "/commercial-furniture/",
    title: "Commercial Furniture in the UAE & GCC",
    description:
      "Sofas, chairs, tables, storage, bedroom, outdoor and games furniture for hotel, restaurant and office projects in the UAE and GCC. Request a quotation.",
  },
  materials: {
    path: "/materials/",
    title: "Fabrics, Leathers & Lighting in the UAE & GCC",
    description:
      "Upholstery and drapery fabrics, leathers, trimmings, wallcoverings, lighting, rugs and objects for hotel, restaurant and office projects in the UAE and GCC.",
  },
  cad: {
    path: "/resources/cad-3d-models/",
    title: "CAD & 3D Files: DWG, SketchUp & Revit",
    description:
      "Request DWG drawings, SketchUp models, Revit families and PDF specification sheets for BigTree furniture and products. Our sales team emails the files.",
  },
  insights: {
    path: "/insights/",
    title: "Insights: Commercial Interiors Guides",
    description:
      "Practical guides for specifying furniture, fabrics, leathers and lighting for hotel, restaurant and office projects in the UAE and across the GCC.",
  },
  estimator: {
    path: "/project-estimator/",
    title: "Project Furniture Estimator for UAE & GCC",
    description:
      "Estimate the furniture budget for café, restaurant, hotel and office projects in the UAE and GCC. Choose the industry, quantity and style.",
  },
  contact: {
    path: "/contact/",
    title: "Contact Us for UAE & GCC Project Quotations",
    description:
      "Contact BigTree UAE in Business Bay, Dubai by WhatsApp, phone or email, or send your project details for a furniture, fabrics and lighting quotation.",
  },
} satisfies Record<string, PageEntry>;

/** Every indexable page, project type pages and Insights articles included. */
export const indexablePages: PageEntry[] = [
  ...Object.values(pages),
  ...sectors.map(({ path, title, description }) => ({ path, title, description })),
  ...articles,
];

/**
 * True when an internal path has a published page. Links to pages that are not
 * built yet are hidden or rendered as plain text, so the live site has no 404 links.
 * Adding a page to the registry above switches its links on everywhere.
 */
export function isLive(href: string): boolean {
  return indexablePages.some((page) => page.path === href);
}
