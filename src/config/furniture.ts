import { site } from "@/config/site";

/** Product category pages in the BigTree catalogue on bigtree-group.com. */
export const catalogueUrl = `${site.groupWebsite}/product-category`;
export const furnitureCatalogueUrl = `${catalogueUrl}/furniture/`;

export type FurnitureRange = {
  /** Stable key, also used to pick the range's image. */
  key: string;
  title: string;
  /** Product types, as named in the catalogue's subcategories. */
  items: string;
  /** Category page in the BigTree catalogue. */
  href: string;
  alt: string;
};

/**
 * Furniture ranges on /commercial-furniture/, also listed in llms.txt and the
 * page's structured data (kept in sync by tests). Product types and images come
 * from the BigTree catalogue (bigtree-group.com), December 2026.
 */
export const furnitureRanges: FurnitureRange[] = [
  {
    key: "sofas",
    title: "Sofas",
    items: "Linear and modular sofas, sectionals, chaise longues, daybeds and sofa beds",
    href: `${catalogueUrl}/furniture/seating/sofas/`,
    alt: "Curved chaise sofa upholstered in light beige fabric",
  },
  {
    key: "seating",
    title: "Chairs, stools and benches",
    items:
      "Dining armchairs and side chairs, lounge, accent and swivel chairs, bar stools, benches, ottomans and poufs",
    href: `${catalogueUrl}/furniture/seating/`,
    alt: "Upholstered dining armchair with a curved back and light timber legs",
  },
  {
    key: "tables",
    title: "Tables",
    items:
      "Coffee, side and console tables, round, rectangular, café and bar tables, and table bases",
    href: `${catalogueUrl}/furniture/tables/`,
    alt: "Square side table with a travertine look top on a round pedestal base",
  },
  {
    key: "outdoor",
    title: "Outdoor furniture",
    items:
      "Outdoor sofas, lounge and dining chairs, stools, dining and lounge tables, and parasols",
    href: `${catalogueUrl}/outdoor-2/`,
    alt: "Outdoor lounge set with a rounded grey sofa, armchair and low round table",
  },
  {
    key: "storage",
    title: "Storage",
    items: "Shelving, sideboards and cabinets",
    href: `${catalogueUrl}/furniture/storage/`,
    alt: "Low sideboard with an olive lacquered front and slim metal legs",
  },
  {
    key: "bedrooms",
    title: "Bedrooms",
    items: "Beds, headboards and nightstands",
    href: `${catalogueUrl}/furniture/bedroom/`,
    alt: "Boxspring bed base upholstered in brown fabric with a white mattress",
  },
  {
    key: "desks",
    title: "Desks",
    items: "Work desks and executive desks",
    href: `${catalogueUrl}/furniture/desks-furniture/`,
    alt: "Long desk with a grey top on black trapezoid steel legs",
  },
  {
    key: "games",
    title: "Games tables",
    items: "Pool, table tennis, foosball, air hockey and multi-game tables",
    href: `${catalogueUrl}/furniture/entertainment-furniture/`,
    alt: "Air hockey table with a black frame and an overhead scoreboard",
  },
  {
    key: "bathroom",
    title: "Bathroom fixtures",
    items: "Washbasins, countertops, mirrors, shower trays, bathtubs and bathroom accessories",
    href: `${catalogueUrl}/furniture/fixtures/`,
    alt: "White freestanding washbasin with a wall mounted tap",
  },
];
