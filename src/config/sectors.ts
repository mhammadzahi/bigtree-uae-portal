import { catalogueUrl, type CatalogueRange } from "@/config/catalogue";
import type { PageEntry } from "@/config/pages";
import { sectorLinks, serviceAreaText } from "@/config/site";
import type { FaqItem } from "@/lib/json-ld";

type Link = { label: string; href: string };

export type Sector = PageEntry & {
  key: "hotel" | "restaurant" | "office";
  /** Breadcrumb and link label, from sectorLinks. */
  label: string;
  headline: string;
  intro: string;
  heroAlt: string;
  areasHeading: string;
  areas: { title: string; body: string }[];
  ranges: CatalogueRange[];
  /** Further catalogue categories for this sector. */
  more: Link[];
  /** Insights guides and other pages on this site. */
  related: Link[];
  faq: FaqItem[];
};

const linkFor = (key: number) => sectorLinks[key];

/**
 * Project type pages under /commercial-furniture/. Hand-written for three
 * sectors (never generated per city or keyword). Ranges and product types come
 * from the BigTree catalogue (bigtree-group.com), December 2026; FAQ answers
 * use catalogue facts and confirmed business details only.
 */
export const sectors: Sector[] = [
  {
    key: "hotel",
    label: linkFor(0).label,
    path: linkFor(0).href,
    title: "Hotel Furniture Supplier in the UAE & GCC",
    description:
      "Beds, lobby sofas, lounge chairs, tables, drapery and bathroom fixtures for hotels and serviced apartments in the UAE and GCC. Request a quotation.",
    headline: "Hotel furniture for UAE and GCC projects",
    intro:
      "Furniture, fabrics and fixtures for guest rooms, lobbies, all day dining and public areas in hotels and serviced apartments, from the BigTree catalogue.",
    heroAlt: "Blue upholstered sofa with pink and blue cushions in a dark panelled interior",
    areasHeading: "Furniture for every area of a hotel",
    areas: [
      {
        title: "Guest rooms",
        body: "Beds and headboards, nightstands, lounge chairs, drapery, bedding sets and guestroom accessories.",
      },
      {
        title: "Lobbies and lounges",
        body: "Sofas, lounge and accent chairs, coffee and side tables, rugs and lighting.",
      },
      {
        title: "All day dining",
        body: "Dining chairs, dining and café tables, bar stools and tableware.",
      },
      {
        title: "Pool decks and terraces",
        body: "Outdoor sofas, lounge and dining chairs, tables, parasols and outdoor lighting.",
      },
      {
        title: "Bathrooms",
        body: "Washbasins, countertops, mirrors, shower trays and bathtubs.",
      },
    ],
    ranges: [
      {
        key: "beds",
        title: "Beds and headboards",
        items: "Beds and headboards for guest rooms",
        href: `${catalogueUrl}/furniture/bedroom/`,
        alt: "Boxspring bed base upholstered in brown fabric with a white mattress",
      },
      {
        key: "sofas",
        title: "Sofas",
        items: "Linear and modular sofas, sectionals, chaise longues and daybeds for lobbies",
        href: `${catalogueUrl}/furniture/seating/sofas/`,
        alt: "Curved chaise sofa upholstered in light beige fabric",
      },
      {
        key: "lounge-chairs",
        title: "Lounge and accent chairs",
        items: "Accent, swivel and lounge chairs, daybeds and ottomans",
        href: `${catalogueUrl}/furniture/seating/lounge-chairs/`,
        alt: "Rounded accent chair upholstered in a green botanical print fabric",
      },
      {
        key: "tables",
        title: "Coffee and side tables",
        items: "Coffee, side, end and console tables",
        href: `${catalogueUrl}/furniture/tables/lounge-tables/`,
        alt: "Square side table with a travertine look top on a round pedestal base",
      },
      {
        key: "drapery",
        title: "Drapery fabrics",
        items: "Blackout and dimout drapery fabrics, voiles and nets",
        href: `${catalogueUrl}/fabrics/drapery-fabrics/`,
        alt: "White sheer drapery fabric with fine vertical grey stripes",
      },
      {
        key: "bathroom",
        title: "Bathroom fixtures",
        items: "Washbasins, countertops, mirrors, shower trays and bathtubs",
        href: `${catalogueUrl}/furniture/fixtures/`,
        alt: "White freestanding washbasin with a wall mounted tap",
      },
    ],
    more: [
      { label: "Guestroom accessories", href: `${catalogueUrl}/objects/horeca-objects/guestroom/` },
      {
        label: "Bedding sets",
        href: `${catalogueUrl}/objects/bed-and-baths/bedding-sets-bed-and-baths/`,
      },
      { label: "Outdoor furniture", href: `${catalogueUrl}/outdoor-2/` },
      { label: "Lighting", href: `${catalogueUrl}/lighting/` },
      { label: "Rugs", href: `${catalogueUrl}/floor-coverings/` },
    ],
    related: [
      {
        label: "A guide to upholstery fabric, drapery and leather types",
        href: "/insights/upholstery-fabric-and-leather-types/",
      },
      {
        label: "Planning outdoor furniture and lighting for hospitality projects",
        href: "/insights/outdoor-furniture-and-lighting/",
      },
    ],
    faq: [
      {
        question: "What hotel furniture does BigTree supply?",
        answer:
          "Beds and headboards, nightstands, sofas, lounge and accent chairs, coffee and side tables, dining chairs and tables, outdoor furniture and bathroom fixtures, plus drapery, bedding sets, guestroom accessories, lighting and rugs.",
      },
      {
        question: "Does BigTree supply blackout curtain fabrics for guest rooms?",
        answer:
          "Yes. The drapery range includes blackout and dimout fabrics, alongside voiles and nets.",
      },
      {
        question: "Can I get CAD files for hotel furniture?",
        answer:
          "Yes. Request DWG, SKP, RFA and PDF specification files at bigtree.ae/resources/cad-3d-models/. Our sales team emails the files available for each product.",
      },
      {
        question: "Which countries does BigTree supply hotel furniture to?",
        answer: `BigTree serves projects across the GCC, including the ${serviceAreaText()}.`,
      },
      {
        question: "Are prices published?",
        answer: "No. Pricing is confirmed per project in a quotation.",
      },
    ],
  },
  {
    key: "restaurant",
    label: linkFor(1).label,
    path: linkFor(1).href,
    title: "Restaurant & Café Seating in the UAE & GCC",
    description:
      "Dining chairs, bar stools, benches, café and dining tables for restaurants, cafés and bars in the UAE and GCC. Browse the ranges and request a quotation.",
    headline: "Restaurant and café seating for UAE and GCC projects",
    intro:
      "Dining chairs, bar stools, benches and tables for restaurants, cafés, bars and F&B outlets, from the BigTree catalogue.",
    heroAlt:
      "Upholstered dining armchair, round café table with a dark top and a rust bouclé bar stool",
    areasHeading: "Seating for every part of a restaurant",
    areas: [
      {
        title: "Dining rooms",
        body: "Dining armchairs and side chairs with round, rectangular and café tables.",
      },
      { title: "Bars and counters", body: "Bar stools and bar tables." },
      {
        title: "Lounges and waiting areas",
        body: "Benches, sofas, lounge chairs and low stools.",
      },
      { title: "Terraces", body: "Outdoor dining chairs, stools, tables and parasols." },
      { title: "Tabletop", body: "Restaurant and bar accessories, dinnerware and drinkware." },
    ],
    ranges: [
      {
        key: "dining-chairs",
        title: "Dining chairs",
        items: "Dining armchairs, side chairs and stackable chairs",
        href: `${catalogueUrl}/furniture/seating/dining-chairs/`,
        alt: "Upholstered dining armchair with a curved back and light timber legs",
      },
      {
        key: "bar-stools",
        title: "Bar stools",
        items: "Low and high back bar stools and bar chairs",
        href: `${catalogueUrl}/furniture/seating/stools/bar-stools/`,
        alt: "High bar chair upholstered in rust bouclé on slim black legs",
      },
      {
        key: "benches",
        title: "Benches",
        items: "Upholstered and outdoor benches",
        href: `${catalogueUrl}/furniture/seating/stools/benches/`,
        alt: "Low bench with a green bouclé seat on dark timber legs",
      },
      {
        key: "tables",
        title: "Dining and café tables",
        items: "Round, oval, rectangular, square, café and bar tables, and table bases",
        href: `${catalogueUrl}/furniture/tables/dining-tables/`,
        alt: "Round café table with a glossy dark top on a pedestal base",
      },
      {
        key: "outdoor",
        title: "Outdoor furniture",
        items: "Outdoor dining chairs, stools, dining tables and parasols",
        href: `${catalogueUrl}/outdoor-2/`,
        alt: "Outdoor lounge set with a rounded grey sofa, armchair and low round table",
      },
      {
        key: "accessories",
        title: "Restaurant and bar accessories",
        items: "Napkin holders, table reserve plates, blenders and tableware",
        href: `${catalogueUrl}/objects/horeca-objects/restaurant-bar/`,
        alt: "Set of brass nesting bowls",
      },
    ],
    more: [
      { label: "Low stools", href: `${catalogueUrl}/furniture/seating/stools/` },
      { label: "Tableware", href: `${catalogueUrl}/objects/tableware/` },
      { label: "Pendants", href: `${catalogueUrl}/lighting/pendants/` },
      { label: "Upholstery fabrics", href: `${catalogueUrl}/fabrics/` },
      { label: "Leathers", href: `${catalogueUrl}/leathers/` },
    ],
    related: [
      {
        label: "How to brief a furniture and materials quotation",
        href: "/insights/how-to-brief-a-project-quotation/",
      },
      {
        label: "Planning outdoor furniture and lighting for hospitality projects",
        href: "/insights/outdoor-furniture-and-lighting/",
      },
    ],
    faq: [
      {
        question: "What restaurant seating does BigTree supply?",
        answer:
          "Dining armchairs, side chairs and stackable chairs, low and high back bar stools and bar chairs, benches, low stools, sofas and lounge chairs, and outdoor dining chairs and stools.",
      },
      {
        question: "Does BigTree supply restaurant tables and table bases?",
        answer:
          "Yes. The catalogue includes round, oval, rectangular, square, café and bar tables, and separate table bases.",
      },
      {
        question: "Can I choose the upholstery for dining chairs and bar stools?",
        answer:
          "Many dining chairs and bar chairs are listed in several upholstery fabrics and leathers. Include your preferred finish in your enquiry and our team will confirm the options for that product.",
      },
      {
        question: "Can I estimate a budget for a café or restaurant?",
        answer:
          "Yes. The project estimator at bigtree.ae/project-estimator/ covers café and restaurant projects: choose the number of seats and the style.",
      },
      {
        question: "Are prices published?",
        answer: "No. Pricing is confirmed per project in a quotation.",
      },
    ],
  },
  {
    key: "office",
    label: linkFor(2).label,
    path: linkFor(2).href,
    title: "Office Furniture in the UAE & GCC",
    description:
      "Desks, reception sofas, lounge and swivel chairs, tables, storage and games tables for offices and fit outs in the UAE and GCC. Request a quotation.",
    headline: "Office furniture for UAE and GCC projects",
    intro:
      "Desks, reception and breakout seating, tables and storage for offices and corporate fit outs, from the BigTree catalogue.",
    heroAlt: "Desk with a dark top on slim black legs against a concrete wall",
    areasHeading: "Furniture for every area of an office",
    areas: [
      {
        title: "Executive offices",
        body: "Executive desks, storage, lounge chairs and side tables.",
      },
      { title: "Work areas", body: "Work desks, shelving and storage." },
      {
        title: "Reception",
        body: "Sofas, lounge chairs, coffee and side tables, rugs and lighting.",
      },
      {
        title: "Breakout areas",
        body: "Lounge and swivel chairs, café tables, stools and games tables.",
      },
    ],
    ranges: [
      {
        key: "desks",
        title: "Desks",
        items: "Work desks and executive desks",
        href: `${catalogueUrl}/furniture/desks-furniture/`,
        alt: "Long desk with a grey top on black trapezoid steel legs",
      },
      {
        key: "sofas",
        title: "Reception sofas",
        items: "Linear and modular sofas and sectionals",
        href: `${catalogueUrl}/furniture/seating/sofas/`,
        alt: "Curved chaise sofa upholstered in light beige fabric",
      },
      {
        key: "lounge-chairs",
        title: "Lounge and swivel chairs",
        items: "Swivel, accent and lounge chairs, and ottomans",
        href: `${catalogueUrl}/furniture/seating/lounge-chairs/`,
        alt: "Blue upholstered swivel chair on a five star base with castors",
      },
      {
        key: "tables",
        title: "Coffee and side tables",
        items: "Coffee, side, end and console tables",
        href: `${catalogueUrl}/furniture/tables/lounge-tables/`,
        alt: "Square side table with a travertine look top on a round pedestal base",
      },
      {
        key: "storage",
        title: "Storage and shelving",
        items: "Shelving, sideboards and cabinets",
        href: `${catalogueUrl}/furniture/storage/`,
        alt: "Low sideboard with an olive lacquered front and slim metal legs",
      },
      {
        key: "games",
        title: "Games tables",
        items: "Pool, table tennis, foosball, air hockey and multi-game tables for breakout areas",
        href: `${catalogueUrl}/furniture/entertainment-furniture/`,
        alt: "Air hockey table with a black frame and an overhead scoreboard",
      },
    ],
    more: [
      { label: "Café tables", href: `${catalogueUrl}/furniture/tables/dining-tables/cafe-tables/` },
      { label: "Stools", href: `${catalogueUrl}/furniture/seating/stools/` },
      { label: "Lighting", href: `${catalogueUrl}/lighting/` },
      { label: "Rugs", href: `${catalogueUrl}/floor-coverings/` },
      { label: "Textile wallcoverings", href: `${catalogueUrl}/wallcoverings/textiles/` },
    ],
    related: [
      {
        label: "How to brief a furniture and materials quotation",
        href: "/insights/how-to-brief-a-project-quotation/",
      },
      {
        label: "A guide to upholstery fabric, drapery and leather types",
        href: "/insights/upholstery-fabric-and-leather-types/",
      },
    ],
    faq: [
      {
        question: "What office furniture does BigTree supply?",
        answer:
          "Work desks and executive desks, reception sofas, lounge, accent and swivel chairs, coffee and side tables, café tables and stools, storage and shelving, and games tables.",
      },
      {
        question: "Does BigTree supply furniture for breakout areas?",
        answer:
          "Yes. The catalogue includes lounge and swivel chairs, café tables, stools, and pool, table tennis, foosball, air hockey and multi-game tables.",
      },
      {
        question: "Can I estimate a budget for an office project?",
        answer:
          "Yes. The project estimator at bigtree.ae/project-estimator/ covers office projects: choose the number of workstations and the style.",
      },
      {
        question: "Can I get CAD files for office furniture?",
        answer:
          "Yes. Request DWG, SKP, RFA and PDF specification files at bigtree.ae/resources/cad-3d-models/. Our sales team emails the files available for each product.",
      },
      {
        question: "Which countries does BigTree supply office furniture to?",
        answer: `BigTree serves projects across the GCC, including the ${serviceAreaText()}.`,
      },
    ],
  },
];
