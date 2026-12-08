import type { PageEntry } from "@/config/pages";

export type Article = PageEntry & {
  /** Visible headline; the shorter `title` is used for search results. */
  headline: string;
  /** One or two sentences for the Insights hub and llms.txt. */
  summary: string;
  /** ISO date the article was first published. */
  published: string;
  /** Key of the article's image, see the images map on the hub. */
  image: string;
};

export const insightsPath = "/insights/";

/**
 * Insights articles, newest first. Each has its own route under
 * src/app/insights/. Registered here so they reach the sitemap, the hub page,
 * llms.txt and the internal links. Content uses BigTree's confirmed facts and
 * catalogue only: no performance claims, specifications or fire ratings.
 */
export const articles: Article[] = [
  {
    path: "/insights/how-to-brief-a-project-quotation/",
    title: "How to Brief a Furniture Quotation",
    headline: "How to brief a furniture and materials quotation",
    description:
      "What to include when requesting a quotation for hotel, restaurant or office furniture, fabrics and lighting in the UAE and GCC, and what happens next.",
    summary:
      "The details that make a quotation request quick to answer: products, references, quantities, location and timeline, and how BigTree follows up.",
    published: "2026-12-08",
    image: "brief",
  },
  {
    path: "/insights/upholstery-fabric-and-leather-types/",
    title: "Upholstery Fabric and Leather Types Guide",
    headline: "A guide to upholstery fabric, drapery and leather types",
    description:
      "Velvet, bouclé, chenille, jacquard, blackout and dimout drapery, aniline and pigmented leathers: what each term means when specifying a commercial interior.",
    summary:
      "Plain definitions of the fabric, drapery and leather types in the BigTree catalogue, to help you shortlist materials before you ask for a quotation.",
    published: "2026-12-08",
    image: "fabrics",
  },
  {
    path: "/insights/outdoor-furniture-and-lighting/",
    title: "Outdoor Furniture & Lighting for Hotels",
    headline: "Planning outdoor furniture and lighting for hospitality projects",
    description:
      "Outdoor seating, tables, parasols and fabrics, and bollard, flood, in ground and step lights: planning terraces, pool decks and gardens for hotels.",
    summary:
      "The outdoor furniture and lighting types in the BigTree catalogue, and the information to gather for terraces, pool decks and gardens.",
    published: "2026-12-08",
    image: "outdoor",
  },
];
