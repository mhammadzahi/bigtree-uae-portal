import type { Metadata } from "next";
import Link from "next/link";
import { catalogueUrl } from "@/config/catalogue";
import { articles } from "@/config/insights";
import { pages } from "@/config/pages";
import type { FaqItem } from "@/lib/json-ld";
import { pageMetadata } from "@/lib/seo";
import { ArticleLayout } from "@/components/article-layout";

const article = articles.find((a) => a.path === "/insights/outdoor-furniture-and-lighting/")!;

export const metadata: Metadata = pageMetadata(article);

const outdoor = `${catalogueUrl}/outdoor-2`;
const lighting = `${outdoor}/lighting-outdoor-2`;

function CatalogueLink({ href, children }: { href: string; children: string }) {
  return (
    <a href={href} target="_blank" rel="noopener">
      {children}
    </a>
  );
}

const faq: FaqItem[] = [
  {
    question: "Does BigTree supply outdoor furniture and lighting?",
    answer:
      "Yes. The catalogue includes outdoor sofas, lounge and dining chairs, stools, dining and lounge tables and parasols, and bollard, flood, wall, in ground, step and path and rechargeable lights.",
  },
  {
    question: "Are outdoor fabrics available?",
    answer: "Yes. The fabric catalogue includes a range of woven outdoor fabrics.",
  },
  {
    question: "How do I make sure products suit my outdoor area?",
    answer:
      "Tell us the project location and each area's exposure, for example full sun, shade, poolside or coastal, and our team will confirm the options for each area.",
  },
];

export default function OutdoorPage() {
  return (
    <ArticleLayout article={article} faq={faq}>
      <p>
        Terraces, pool decks, rooftops and gardens are often the busiest spaces in a hotel or
        restaurant. Planning their furniture and lighting together, from the first brief, keeps the
        layout, the finishes and the evening atmosphere consistent. This guide covers the outdoor
        ranges in the BigTree catalogue and the information to gather before you ask for a
        quotation.
      </p>

      <h2>Outdoor furniture</h2>
      <ul>
        <li>
          <CatalogueLink href={`${outdoor}/seating-outdoor-2/sofas-seating-outdoor-2/`}>
            Sofas
          </CatalogueLink>{" "}
          and{" "}
          <CatalogueLink href={`${outdoor}/seating-outdoor-2/lounge-chairs-seating-outdoor-2/`}>
            lounge chairs
          </CatalogueLink>{" "}
          for terraces, lounges and pool decks.
        </li>
        <li>
          <CatalogueLink href={`${outdoor}/seating-outdoor-2/dining-chairs-seating-outdoor-2/`}>
            Dining chairs
          </CatalogueLink>{" "}
          and{" "}
          <CatalogueLink href={`${outdoor}/seating-outdoor-2/stools-seating-outdoor-2/`}>
            stools
          </CatalogueLink>{" "}
          for outdoor dining and bars.
        </li>
        <li>
          <CatalogueLink href={`${outdoor}/tables-outdoor-2/`}>
            Dining and lounge tables
          </CatalogueLink>
          .
        </li>
        <li>
          <CatalogueLink href={`${outdoor}/parasols/`}>Parasols</CatalogueLink> for shade.
        </li>
        <li>
          <CatalogueLink href={`${catalogueUrl}/fabrics/outdoor-fabrics/`}>
            Woven outdoor fabrics
          </CatalogueLink>{" "}
          for cushions and upholstery.
        </li>
      </ul>

      <h2>Outdoor lighting types</h2>
      <dl>
        <dt>
          <CatalogueLink href={`${lighting}/bollard-lights-lighting-outdoor-2/`}>
            Bollard lights
          </CatalogueLink>
        </dt>
        <dd>Short posts that light paths, driveways and the edges of planted areas.</dd>
        <dt>
          <CatalogueLink href={`${lighting}/flood-lights-lighting-outdoor-2/`}>
            Flood lights
          </CatalogueLink>
        </dt>
        <dd>Wide beams for lighting facades, trees and landscape features.</dd>
        <dt>
          <CatalogueLink href={`${lighting}/wall-lights-lighting-outdoor-2/`}>
            Wall lights
          </CatalogueLink>
        </dt>
        <dd>Mounted on walls beside entrances, terraces and walkways.</dd>
        <dt>
          <CatalogueLink href={`${lighting}/inground-lights-lighting-outdoor-2/`}>
            In ground lights
          </CatalogueLink>
        </dt>
        <dd>Recessed into the ground to light trees, walls and paths from below.</dd>
        <dt>
          <CatalogueLink href={`${outdoor}/step-path-lights/`}>Step and path lights</CatalogueLink>
        </dt>
        <dd>Low level lights that mark steps, edges and routes.</dd>
        <dt>
          <CatalogueLink href={`${lighting}/rechargeable-lights-lighting-outdoor-2/`}>
            Rechargeable lights
          </CatalogueLink>
        </dt>
        <dd>Cordless lamps for dining tables and terraces where there is no power point.</dd>
        <dt>
          <CatalogueLink
            href={`${outdoor}/floor-lamps-outdoor-2/architectural-planters-floor-lamps-outdoor-2/`}
          >
            Architectural planters
          </CatalogueLink>
        </dt>
        <dd>Planters with integrated lighting, combining greenery and light in one piece.</dd>
      </dl>

      <h2>What to gather before you ask for a quotation</h2>
      <ul>
        <li>
          <strong>The areas:</strong> terrace, pool deck, rooftop, garden or outdoor dining, with a
          layout or drawing if you have one.
        </li>
        <li>
          <strong>Capacity:</strong> the number of covers, loungers or seats for each area.
        </li>
        <li>
          <strong>Exposure:</strong> full sun, shade, poolside or coastal, so our team can confirm
          suitable options for each area.
        </li>
        <li>
          <strong>Lighting needs:</strong> which paths, steps, trees and facades need light, and
          where power is available.
        </li>
        <li>
          <strong>Finishes and colours</strong> from your design, and any product references from
          the catalogue.
        </li>
        <li>
          <strong>Project city, country and preferred delivery date.</strong>
        </li>
      </ul>
      <p>
        Our guide on{" "}
        <Link href="/insights/how-to-brief-a-project-quotation/">how to brief a quotation</Link>{" "}
        covers the rest. For indoor ranges, see{" "}
        <Link href={pages.commercialFurniture.path}>commercial furniture</Link> and{" "}
        <Link href={pages.materials.path}>lighting and materials</Link>.
      </p>
    </ArticleLayout>
  );
}
