import Link from "next/link";
import { catalogueUrl } from "@/config/catalogue";
import { pages } from "@/config/pages";
import type { FaqItem } from "@/lib/json-ld";

export const faq: FaqItem[] = [
  {
    question: "What does FF&E stand for?",
    answer:
      "FF&E stands for furniture, fixtures and equipment: the movable items that furnish a hotel, restaurant, office or other commercial space, as opposed to the building itself.",
  },
  {
    question: "What is the difference between FF&E and OS&E?",
    answer:
      "FF&E covers the furniture, lighting, soft furnishings and other items that furnish a space. OS&E, operating supplies and equipment, covers the smaller items used to run it day to day, such as linen, towels, tableware, glassware and guest amenities.",
  },
  {
    question: "Are curtains and rugs part of FF&E?",
    answer:
      "Usually, yes. Drapery, rugs and other soft furnishings are normally listed in the FF&E schedule with the furniture and decorative lighting. Where the line falls between FF&E, OS&E and fit out is agreed for each project.",
  },
  {
    question: "Does BigTree supply FF&E?",
    answer:
      "BigTree supplies furniture, upholstery fabrics, leathers, drapery, lighting, rugs and bathroom fixtures from its catalogue for hotel, restaurant and office projects in the UAE and the GCC. Send your FF&E schedule or brief for a quotation.",
  },
];

/** The guide's English body; the Arabic body is in body-ar.tsx. */
export function Body() {
  return (
    <>
      <p>
        FF&amp;E stands for <strong>furniture, fixtures and equipment</strong>. In hotels,
        restaurants and offices, it means the movable items that furnish a space and make it usable:
        the beds, sofas, chairs and tables, the decorative lighting, the curtains and rugs. It sits
        alongside the building and its fit out, which are planned and contracted separately.
      </p>

      <h2>What FF&amp;E includes</h2>
      <p>
        An FF&amp;E schedule lists every item to be supplied, area by area. In a hotel, it typically
        covers:
      </p>
      <ul>
        <li>
          <strong>Guest rooms:</strong> beds and headboards, sofas, lounge and desk chairs, coffee
          and side tables, desks, lamps, curtains and rugs.
        </li>
        <li>
          <strong>Lobbies and lounges:</strong> sofas, lounge chairs, coffee tables, rugs and
          decorative lighting.
        </li>
        <li>
          <strong>Restaurants and bars:</strong> dining chairs, bar stools, benches and dining
          tables.
        </li>
        <li>
          <strong>Outdoor areas:</strong> sofas, lounge and dining chairs, tables and parasols for
          terraces and pool decks.
        </li>
        <li>
          <strong>Materials:</strong> the upholstery fabrics, leathers and drapery fabrics specified
          for each item.
        </li>
      </ul>
      <p>
        Restaurants and offices use the same approach: an office FF&amp;E schedule covers desks,
        task and meeting chairs, reception and breakout seating, tables and storage.
      </p>

      <h2>FF&amp;E, OS&amp;E and fit out</h2>
      <dl>
        <dt>FF&amp;E (furniture, fixtures and equipment)</dt>
        <dd>
          The furniture, lighting, soft furnishings and decorative items that furnish a space.
        </dd>
        <dt>OS&amp;E (operating supplies and equipment)</dt>
        <dd>
          The smaller items used to run the business day to day, such as linen, towels, tableware,
          glassware, cutlery, kitchen utensils and guest amenities.
        </dd>
        <dt>Fit out</dt>
        <dd>
          The built interior: walls, floors, ceilings, built in joinery and building services.
        </dd>
      </dl>
      <p>
        The boundaries are not fixed. Each project sets them in its responsibility matrix, so
        confirm which items sit in the FF&amp;E package before you ask for quotations.
      </p>

      <h2>How FF&amp;E procurement works</h2>
      <ol>
        <li>
          <strong>Design and specification.</strong> The interior designer prepares the FF&amp;E
          schedule: an item code, description, dimensions, finishes, fabric and quantity for every
          piece, with drawings or images.
        </li>
        <li>
          <strong>Budget.</strong> The schedule is priced against the project budget, often with
          early estimates while the design develops.
        </li>
        <li>
          <strong>Sourcing and quotations.</strong> Suppliers quote against the schedule, proposing
          catalogue products or alternatives where an item is not available as specified.
        </li>
        <li>
          <strong>Samples and approvals.</strong> Fabric, leather and finish samples are reviewed
          and approved by the designer and the client.
        </li>
        <li>
          <strong>Ordering and production.</strong> Approved items are ordered, and lead times are
          tracked against the opening date.
        </li>
        <li>
          <strong>Delivery and installation.</strong> Items are delivered to site and placed in each
          area. Who handles installation is agreed per project.
        </li>
      </ol>

      <h2>What to prepare before asking for quotations</h2>
      <ul>
        <li>The FF&amp;E schedule, or a list of item types and quantities for each area.</li>
        <li>Drawings, images or product references for each item.</li>
        <li>Finishes, fabrics and leathers, with codes where the design specifies them.</li>
        <li>
          Any requirements set by your local authority or operator, such as fire performance, so
          suppliers can provide the right certificates.
        </li>
        <li>The project city and country, and the date the items must be on site.</li>
      </ul>
      <p>
        Our guide on{" "}
        <Link href="/insights/how-to-brief-a-project-quotation/">how to brief a quotation</Link>{" "}
        explains each point, and the <Link href={pages.estimator.path}>project estimator</Link>{" "}
        helps when quantities are not fixed yet.
      </p>

      <h2>FF&amp;E from the BigTree catalogue</h2>
      <p>
        BigTree supplies{" "}
        <a href={`${catalogueUrl}/furniture/`} target="_blank" rel="noopener">
          furniture
        </a>
        ,{" "}
        <a href={`${catalogueUrl}/fabrics/`} target="_blank" rel="noopener">
          upholstery and drapery fabrics
        </a>
        ,{" "}
        <a href={`${catalogueUrl}/leathers/`} target="_blank" rel="noopener">
          leathers
        </a>
        ,{" "}
        <a href={`${catalogueUrl}/lighting/`} target="_blank" rel="noopener">
          lighting
        </a>
        , rugs and bathroom fixtures for projects in the UAE and the GCC. See the ranges for{" "}
        <Link href="/commercial-furniture/hotel-furniture-uae/">hotels</Link>,{" "}
        <Link href="/commercial-furniture/restaurant-seating-uae/">restaurants and cafés</Link> and{" "}
        <Link href="/commercial-furniture/office-furniture-uae/">offices</Link>, browse the{" "}
        <Link href={pages.collections.path}>collections</Link>, or request{" "}
        <Link href={pages.cad.path}>CAD and 3D files</Link> for design development.
      </p>
    </>
  );
}
