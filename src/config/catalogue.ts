import { site } from "@/config/site";

/** Product category pages in the BigTree catalogue on bigtree-group.com. */
export const catalogueUrl = `${site.groupWebsite}/product-category`;

/** A range shown on a hub page, linked to its category in the BigTree catalogue. */
export type CatalogueRange = {
  /** Stable key, also used to pick the range's image. */
  key: string;
  title: string;
  /** Product types, as named in the catalogue's subcategories. */
  items: string;
  /** Category page in the BigTree catalogue. */
  href: string;
  alt: string;
  /** Arabic title, product types and image alt text, for the Arabic pages. */
  ar: { title: string; items: string; alt: string };
};
