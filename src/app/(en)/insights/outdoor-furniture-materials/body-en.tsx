import Link from "next/link";
import { catalogueUrl } from "@/config/catalogue";
import { sectorLinks } from "@/config/site";
import type { FaqItem } from "@/lib/json-ld";
import {
  type Comparison,
  ComparisonTable,
} from "@/app/(en)/insights/upholstery-fabric-and-leather-types/body-en";

/** The GRTN Selection on bigtree-group.com: the source of every catalogue figure below. */
export const grtn = "https://bigtree-group.com/collection/grtn-selection/";
export const productCare = "https://bigtree-group.com/product-care/";

/** Primary sources for the general guidance, each checked against the quoted text. */
export const sources = {
  woodHandbook:
    "https://ww2.arb.ca.gov/sites/default/files/barcu/regact/2014/capandtradeprf14/usfswoodhandbook2010.pdf",
  aluminium:
    "https://www.aluminum.org/sites/default/files/2021-10/GreenBuildingGuidelines_AluminumAssociation_2015_0.pdf",
  alloys: "https://www.aluminum.org/standards",
  marine: "https://www.osti.gov/etdeweb/biblio/654373",
  fabric: "https://sanweb.lib.msu.edu/DMC/Ag.%20Ext.%202007-Chelsie/PDF/e1772-1984.pdf",
};

export function Source({ href, children }: { href: string; children: string }) {
  return (
    <a href={href} target="_blank" rel="noopener">
      {children}
    </a>
  );
}

const table: Comparison = {
  caption:
    "BigTree catalogue facts: how each material is used in the 271 GRTN Selection listings, checked on 1 January 2027. Each colour is listed separately.",
  columns: ["Material", "Listings", "Where the catalogue uses it", "Ask before you specify"],
  rows: [
    [
      "Aluminium",
      "260",
      "Frames of sofas, armchairs, sunbeds, bar stools and tables, and some table tops.",
      "The alloy and the surface finish, for coastal sites.",
    ],
    [
      "Synthetic rope",
      "149",
      "Woven over aluminium frames for seats and backs, in polyester, polyolefin, acrylic, textilene, rubber and synthetic ropes. Diameters of 6, 8 and 9 mm are listed.",
      "Sun and fade data for the rope, and how to clean it.",
    ],
    [
      "Olefin fabric",
      "111",
      "Cushions on sofas, armchairs, bar stools, daybeds and sunbeds.",
      "Fade and abrasion test data, and whether the covers come off.",
    ],
    [
      "Acrylic fabric",
      "45",
      "Cushions on modular sofas, sofas, armchairs, poufs and sunbeds.",
      "Fade and abrasion test data, and whether the covers come off.",
    ],
    [
      "Textilene",
      "37",
      "Seats and backs, mainly on armchairs, sunbeds and sofas.",
      "Sun and fade data, and how to clean it.",
    ],
    [
      "Teak",
      "26",
      "Modular sofas, sofas, armchairs, poufs and tables; 25 of the 26 combine teak with aluminium.",
      "The finish, the care it needs, and whether it may weather to grey.",
    ],
    [
      "Steel and iron",
      "13",
      "Nine table bases, two armchairs, a bar stool and a table; three listings are galvanised steel.",
      "The finish, for coastal sites.",
    ],
  ],
};

export const faq: FaqItem[] = [
  {
    question: "What is the best material for outdoor furniture in the GCC?",
    answer:
      "No single material suits every area. In BigTree's GRTN Selection, most pieces pair an aluminium frame with synthetic rope or textilene and cushions in olefin or acrylic fabric. Choose by the exposure of each area, such as full sun, shade or the coast, and confirm the finish and care for the exact product.",
  },
  {
    question: "Is teak good for outdoor furniture in hot climates?",
    answer:
      "The USDA Wood Handbook rates old-growth teak heartwood as very resistant to decay and young-growth teak as moderately resistant, and notes that decay resistance may be less in warm, humid climates. Sunlight also weathers wood, which can turn silvery grey. Ask for the finish and care of the exact piece.",
  },
  {
    question: "Does aluminium outdoor furniture corrode near the sea?",
    answer:
      "Aluminium forms a natural oxide coating that resists corrosion, and surface treatments can improve it, according to the Aluminum Association. Salt particles from marine air intensify the corrosion of metals, so for coastal sites ask for the alloy and the finish of the exact product.",
  },
];

/** The article's English body; the Arabic body is in body-ar.tsx. */
export function Body() {
  return (
    <>
      <p>
        In BigTree&apos;s outdoor furniture collection, most pieces pair an aluminium frame with
        synthetic rope or textilene and cushions in outdoor fabric, with teak as a timber accent. No
        material is free of care: strong sun affects wood and fabrics, and salt air near the coast
        speeds up the corrosion of metals. Choose each material by the exposure of the area it will
        sit in, then confirm the finish and care for the exact product.
      </p>
      <p>
        This guide sets out the materials in BigTree&apos;s outdoor furniture, with exact figures
        from the catalogue, and the general guidance behind each choice, with its source. For the
        types of outdoor furniture and lighting, see our{" "}
        <Link href="/insights/outdoor-furniture-and-lighting/">outdoor furniture and lighting</Link>{" "}
        guide.
      </p>

      <h2>Materials in the BigTree catalogue</h2>
      <p>
        The <Source href={grtn}>GRTN Selection</Source> is the outdoor furniture collection in the
        BigTree catalogue: sofas, armchairs, sunbeds, daybeds, bar stools and tables. On 1 January
        2027 it had 271 listings, with each colour listed separately, and every listing is tagged
        for contract, hospitality, residential, indoor and outdoor use.
      </p>
      <ComparisonTable table={table} />
      <p>Other details that appear in the product descriptions:</p>
      <ul>
        <li>76 listings mention quick dry foam.</li>
        <li>
          63 listings are described as stackable, including armchairs, bar stools and sunbeds.
        </li>
        <li>31 listings have removable cushions or removable cushion covers.</li>
        <li>20 listings describe their fabric as water-repellent.</li>
        <li>
          20 listings, all sofas, armchairs and daybeds, carry a &quot;Weather Resistance&quot; tag.
          The catalogue does not say what the tag covers, so ask before you rely on it.
        </li>
      </ul>

      <h2>What sun and salt do to outdoor materials</h2>
      <p>
        The general guidance below comes from the sources linked in each point. It is not a test
        result for any BigTree product.
      </p>
      <dl>
        <dt>Aluminium</dt>
        <dd>
          Aluminium naturally forms a protective oxide coating that resists corrosion, and surface
          treatments can improve this further, according to the{" "}
          <Source href={sources.aluminium}>Aluminum Association</Source>. The association notes that{" "}
          <Source href={sources.alloys}>5xxx series alloys</Source> resist corrosion in the marine
          environment. The catalogue does not list the alloy, so ask for it on coastal projects.
        </dd>
        <dt>Metals near the sea</dt>
        <dd>
          In marine atmospheres, salt particles deposited on metal surfaces intensify corrosion, and
          the effect falls with distance from the shore, according to{" "}
          <Source href={sources.marine}>a study of marine atmospheres by Chico et al.</Source>{" "}
          (1998). For a beach club or a seafront terrace, tell your supplier how close the area is
          to the sea.
        </dd>
        <dt>Teak and other wood</dt>
        <dd>
          The USDA Forest Products Laboratory&apos;s{" "}
          <Source href={sources.woodHandbook}>Wood Handbook</Source> (2010, Table 14–1) rates
          old-growth teak heartwood as very resistant to decay and young-growth teak as moderately
          resistant. It adds that decay resistance may be less in warm, humid climates. The same
          handbook explains that ultraviolet radiation in sunlight breaks down the surface of wood,
          and that weathered wood can turn silvery grey, most often in arid or coastal regions.
        </dd>
        <dt>Fabrics</dt>
        <dd>
          &quot;Sunlight will deteriorate almost any fabric over time&quot;, as a{" "}
          <Source href={sources.fabric}>Michigan State University Extension bulletin</Source> puts
          it. Ask for the fade and abrasion test data of the exact outdoor fabric, and plan where
          cushions are stored when an area is not in use.
        </dd>
      </dl>

      <h2>Choosing materials by project</h2>
      <h3>Hotels and resorts</h3>
      <p>
        A hotel often has several outdoor areas with different exposure: a pool deck in full sun, a
        shaded terrace outside all-day dining, a rooftop lounge. The GRTN Selection lists 23 sunbeds
        and 8 daybeds for pool decks; 13 of the sunbeds have textilene seats and backs. Specify each
        area separately rather than one finish for the whole site. See{" "}
        <Link href={sectorLinks[0].href}>hotel furniture</Link>.
      </p>
      <h3>Restaurants and cafés</h3>
      <p>
        Terrace seating is moved, cleaned and often stacked at the end of the day. Stackable rope
        armchairs and the 16 bar stools in the GRTN Selection suit outdoor dining and bars; note
        whether the seats will stay out overnight. See{" "}
        <Link href={sectorLinks[1].href}>restaurant furniture</Link>.
      </p>
      <h3>Offices and residences</h3>
      <p>
        Roof terraces and courtyards can be in full sun for much of the day. Lounge sets with
        removable cushion covers make cleaning easier. See{" "}
        <Link href={sectorLinks[2].href}>office furniture</Link>.
      </p>

      <h2>Checklist: confirm before you order</h2>
      <ul>
        <li>
          <strong>Exposure of each area:</strong> full sun, shade, covered, poolside, or how far it
          is from the sea.
        </li>
        <li>
          <strong>Frame:</strong> the aluminium alloy and the surface finish, especially for coastal
          sites.
        </li>
        <li>
          <strong>Fabrics and rope:</strong> fade and abrasion test data, and whether cushion covers
          come off for cleaning.
        </li>
        <li>
          <strong>Teak:</strong> the finish, the care it needs, and whether the design allows it to
          weather to grey.
        </li>
        <li>
          <strong>Tags:</strong> what &quot;Weather Resistance&quot; means for the pieces that carry
          it.
        </li>
        <li>
          <strong>Care:</strong> cleaning and storage instructions for each material. See
          BigTree&apos;s <Source href={productCare}>product care</Source> page.
        </li>
      </ul>
      <p>
        Send the product references and the exposure of each area with your enquiry. Our guide on{" "}
        <Link href="/insights/how-to-brief-a-project-quotation/">how to brief a quotation</Link>{" "}
        lists the rest.
      </p>

      <h2>Related collections</h2>
      <ul>
        <li>
          <Link href="/collections/vc-selection/">VC Selection</Link>: bollard lights, outdoor wall
          lights and rechargeable table lamps for the same terraces and gardens.
        </li>
        <li>
          <Link href="/collections/ldp-selection/">LDP Selection</Link>: flatweave rugs listed for
          indoor and outdoor use.
        </li>
        <li>
          <Link href="/collections/az-selection/">AZ Selection</Link>: curtain fabrics and acrylic
          fabrics for outdoor use.
        </li>
        <li>
          The full <Source href={`${catalogueUrl}/outdoor-2/`}>outdoor catalogue</Source> on
          bigtree-group.com.
        </li>
      </ul>
    </>
  );
}
