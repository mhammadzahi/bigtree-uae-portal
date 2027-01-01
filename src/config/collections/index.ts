import type { CatalogueRange } from "@/config/catalogue";
import type { PageEntry } from "@/config/pages";
import type { FaqItem } from "@/lib/json-ld";
import { apSelection } from "./ap-selection";
import { azSelection } from "./az-selection";
import { ddSelection } from "./dd-selection";
import { dkSelection } from "./dk-selection";
import { bntSelection } from "./bnt-selection";
import { stlzSelection } from "./stlz-selection";
import { ldpSelection } from "./ldp-selection";
import { kanSelection } from "./kan-selection";
import { vcSelection } from "./vc-selection";

/** A link with its Arabic label. Hrefs are catalogue URLs or English site paths. */
type Link = { label: string; href: string; ar: { label: string } };

type Row = { title: string; body: string };

/** How to specify a collection, and the details to confirm before ordering. */
type Specify = { steps: Row[]; confirmIntro: string; confirm: string[] };

/** The collection's text in Arabic, overriding the English fields of the same name. */
type CollectionArabic = {
  title: string;
  description: string;
  summary: string;
  categories: string;
  headline: string;
  intro: string;
  heroAlt: string;
  facts: Row[];
  types: Row[];
  projects?: Row[];
  specify?: Specify;
  faq: FaqItem[];
};

export type Collection = Omit<PageEntry, "ar"> & {
  /** The collection's slug on bigtree-group.com, also its path segment here. */
  key: string;
  /** Collection name as the catalogue writes it, in both languages. */
  name: string;
  /** One line for the collections hub and the agent files. */
  summary: string;
  /** Catalogue categories the collection covers, as one phrase. */
  categories: string;
  headline: string;
  intro: string;
  heroAlt: string;
  /** Key facts from the catalogue, shown as "At a glance". */
  facts: Row[];
  /** Product types in the collection. */
  types: Row[];
  /** Optional: the projects the collection suits. */
  projects?: Row[];
  /** Optional: how to specify it, with the details the catalogue doesn't list. */
  specify?: Specify;
  /** A few sample products, each opening its page in the catalogue. Never the full list. */
  samples: CatalogueRange[];
  /** Catalogue page that lists every product in the collection. */
  catalogueHref: string;
  /** Further catalogue pages for the collection's categories. */
  more: Link[];
  /** Pages on this site. */
  related: Link[];
  faq: FaqItem[];
  ar: CollectionArabic;
};

/**
 * Collections (the catalogue's "Selections") with a page under /collections/.
 * Each is written by hand from its products on bigtree-group.com and shows a
 * sample only. Add a collection here once its products are published there.
 */
export const collections: Collection[] = [
  // Ordered the way a project is specified: furniture first, then the
  // upholstery fabrics and leathers that cover it, then curtains, rugs, wall
  // finishes (textile wallcoverings, then concrete panels), bathroom fixtures
  // and outdoor lighting.
  ddSelection,
  dkSelection,
  stlzSelection,
  azSelection,
  ldpSelection,
  kanSelection,
  bntSelection,
  apSelection,
  vcSelection,
];
