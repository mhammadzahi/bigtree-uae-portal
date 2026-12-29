import Link from "next/link";
import { catalogueUrl } from "@/config/catalogue";
import { pages } from "@/config/pages";
import { sectorLinks } from "@/config/site";
import type { FaqItem } from "@/lib/json-ld";

export const fabrics = `${catalogueUrl}/fabrics`;
export const leathers = `${catalogueUrl}/leathers`;

/** A term linked to its category in the BigTree catalogue. */
export function Term({ href, children }: { href: string; children: string }) {
  return (
    <dt>
      <a href={href} target="_blank" rel="noopener">
        {children}
      </a>
    </dt>
  );
}

export type Comparison = {
  caption: string;
  columns: [string, string, string, string];
  rows: [string, string, string, string][];
};

/**
 * The fabric and leather comparison: general guidance only, with no
 * performance figures or claims about specific products.
 */
export function ComparisonTable({ table }: { table: Comparison }) {
  return (
    <div
      role="region"
      aria-labelledby="comparison-caption"
      tabIndex={0}
      className="mt-6 overflow-x-auto rounded-sm border border-border focus-visible:outline-2 focus-visible:outline-focus"
    >
      <table>
        <caption id="comparison-caption">
          {/* Stays in view, at the screen's width, while a narrow screen scrolls the table. */}
          <span className="sticky start-4 block max-w-[calc(100vw-4rem)]">{table.caption}</span>
        </caption>
        <thead>
          <tr>
            {table.columns.map((column) => (
              <th key={column} scope="col">
                {column}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {table.rows.map(([type, ...cells]) => (
            <tr key={type}>
              <th scope="row">{type}</th>
              {cells.map((cell, i) => (
                <td key={i}>{cell}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const care = "follow the supplier's care instructions for the exact product.";

const comparison: Comparison = {
  caption:
    "General guidance: how upholstery fabric compares with the main leather types. Check each product's details before you specify.",
  columns: ["Material", "Look and feel", "Care", "Typical use"],
  rows: [
    [
      "Upholstery fabric",
      "The widest choice of colours, patterns and textures, from flat weaves to velvet pile and looped bouclé.",
      `Depends on the fibre and finish: ${care}`,
      "Dining and lounge seating, sofas, headboards and cushions.",
    ],
    [
      "Pure aniline leather",
      "Natural grain and markings stay visible, with a soft, open feel.",
      `No pigmented surface coat: ${care}`,
      "Sofas and lounge chairs where a natural look matters.",
    ],
    [
      "Semi aniline leather",
      "A more even colour that keeps much of the natural look.",
      `Light surface coat: ${care}`,
      "Sofas, lounge chairs and dining seating.",
    ],
    [
      "Pigmented and printed leather",
      "An even colour, or a printed pattern or grain.",
      `Pigmented surface coat: ${care}`,
      "Seating where an even colour across many pieces matters.",
    ],
    [
      "Laminated and embossed leather",
      "An applied finish layer, or a grain or pattern pressed into the surface.",
      `Applied finish or pressed surface: ${care}`,
      "Seating and panels with a uniform finish or a decorative surface.",
    ],
    [
      "Velvet leather (nubuck)",
      "An aniline hide, lightly sanded for a soft, velvety touch.",
      `Sanded surface: ${care}`,
      "Upholstery and wall panels.",
    ],
  ],
};

export const faq: FaqItem[] = [
  {
    question: "What is the difference between blackout and dimout fabric?",
    answer:
      "Blackout drapery is made to block light, for rooms that need to be dark. Dimout drapery reduces light and glare without fully darkening the room.",
  },
  {
    question: "What is the difference between aniline and pigmented leather?",
    answer:
      "Pure aniline leather is dyed through with no pigmented surface coat, so its natural grain and markings stay visible. Pigmented leather has a pigmented surface coat that gives an even colour.",
  },
  {
    question: "Which fabric or leather is right for my project?",
    answer:
      "It depends on where and how the material will be used. Share the product references and the application, for example dining chairs, guest room drapery or lounge seating, and our team will confirm the options for your project.",
  },
];

/** The guide's English body; the Arabic body is in body-ar.tsx. */
export function Body() {
  return (
    <>
      <p>
        Fabric and leather names can be confusing when you are building a specification. This guide
        explains the main types in the BigTree catalogue in plain terms, with a link to each range
        so you can browse the materials and note their references.
      </p>

      <h2>Fabric or leather? The short answer</h2>
      <p>
        Neither suits every project. Upholstery fabric offers the widest choice of colours, patterns
        and textures. Leather gives a smooth or softly brushed surface, and how much natural grain
        shows depends on its finish. Choose by where the piece will be used and how it will be
        cleaned, then check the details of the exact product. For pieces by setting, see{" "}
        <Link href={sectorLinks[0].href}>hotel furniture</Link>,{" "}
        <Link href={sectorLinks[1].href}>restaurant furniture</Link> and{" "}
        <Link href={sectorLinks[2].href}>office furniture</Link>.
      </p>
      <ComparisonTable table={comparison} />

      <h3>In the BigTree catalogue</h3>
      <p>
        The <Link href="/collections/dk-selection/">DK Selection</Link> includes velvet, woven,
        bouclé, chenille, jacquard and faux leather upholstery fabrics. The{" "}
        <Link href="/collections/stlz-selection/">STLZ Selection</Link> covers pure aniline,
        semi-aniline, nubuck, and pigmented and printed leathers, and many STLZ leathers are listed
        as flame retardant. Ask for the test documents for the exact product you specify.
      </p>

      <h2>Upholstery fabric types</h2>
      <dl>
        <Term href={`${fabrics}/velvet-fabrics/`}>Velvet</Term>
        <dd>
          A woven fabric with a short, dense cut pile, giving a soft surface with a sheen that
          shifts with the light.
        </dd>
        <Term href={`${fabrics}/boucle-fabrics/`}>Bouclé</Term>
        <dd>Made from looped yarns, giving a nubby, textured surface.</dd>
        <Term href={`${fabrics}/chenille-fabrics/`}>Chenille</Term>
        <dd>
          Woven from a tufted yarn whose fibres stand out from its core, giving a soft, slightly
          raised pile.
        </dd>
        <Term href={`${fabrics}/jacquard-fabrics/`}>Jacquard</Term>
        <dd>A pattern woven into the fabric on a jacquard loom, rather than printed on it.</dd>
        <Term href={`${fabrics}/melange-fabrics/`}>Mélange</Term>
        <dd>Yarns in different colours or shades blended together for a heathered look.</dd>
        <Term href={`${fabrics}/plain-weave/`}>Plain weave</Term>
        <dd>The simplest weave: each weft yarn passes over and under one warp yarn in turn.</dd>
        <Term href={`${fabrics}/dobby-weave/`}>Dobby weave</Term>
        <dd>Small geometric patterns or textures woven in on a dobby loom.</dd>
        <Term href={`${fabrics}/leno-weave/`}>Leno weave</Term>
        <dd>
          Pairs of warp yarns twisted around the weft, creating an open structure that holds its
          shape.
        </dd>
        <Term href={`${fabrics}/wool-effect/`}>Wool effect</Term>
        <dd>Fabrics with the look and texture of woollen cloth.</dd>
        <Term href={`${fabrics}/knitted/`}>Knitted and stretch</Term>
        <dd>
          Knitted fabrics are made by interlooping yarn, and{" "}
          <a href={`${fabrics}/stretch/`} target="_blank" rel="noopener">
            stretch fabrics
          </a>{" "}
          flex, which helps on curved and closely fitted upholstery.
        </dd>
        <Term href={`${fabrics}/faux-leather-fabrics/`}>Faux leather</Term>
        <dd>
          A coated fabric made to look like leather. The catalogue also lists{" "}
          <a href={`${fabrics}/suede/`} target="_blank" rel="noopener">
            suede
          </a>{" "}
          fabrics with a soft, brushed surface.
        </dd>
      </dl>

      <h2>Drapery fabrics</h2>
      <dl>
        <Term href={`${fabrics}/drapery-fabrics/`}>Blackout</Term>
        <dd>Drapery fabrics made to block light, for rooms that need to be dark.</dd>
        <Term href={`${fabrics}/drapery-fabrics/`}>Dimout</Term>
        <dd>Reduces light and glare without fully darkening the room.</dd>
        <Term href={`${fabrics}/voiles/`}>Voiles</Term>
        <dd>
          Lightweight sheers that filter daylight and soften views, often layered with blackout or
          dimout curtains.
        </dd>
        <Term href={`${fabrics}/net/`}>Nets</Term>
        <dd>Open weave sheer fabrics.</dd>
      </dl>

      <h2>Leather types</h2>
      <dl>
        <Term href={`${leathers}/pure-aniline-leathers/`}>Pure aniline</Term>
        <dd>
          Dyed through with transparent dyes and no pigmented surface coat, so the natural grain and
          markings stay visible.
        </dd>
        <Term href={`${leathers}/semi-aniline-leathers/`}>Semi aniline</Term>
        <dd>
          Aniline dyed, with a light surface coat that evens out the colour while keeping much of
          the natural look.
        </dd>
        <Term href={`${leathers}/pigmented-and-printed/`}>Pigmented and printed</Term>
        <dd>
          Pigmented leathers have a surface coat that gives an even colour; printed leathers carry a
          printed pattern or grain.
        </dd>
        <Term href={`${leathers}/laminate-embossed/`}>Laminated and embossed</Term>
        <dd>
          Laminated leathers have a finish layer applied to the surface; embossed leathers have a
          pattern or grain pressed into it.
        </dd>
        <Term href={`${leathers}/velvet-leathers/`}>Velvet</Term>
        <dd>A nubuck leather: an aniline hide lightly sanded for a soft, velvety touch.</dd>
      </dl>

      <h2>Trimmings</h2>
      <p>
        <a href={`${fabrics}/trimmings/`} target="_blank" rel="noopener">
          Trimmings
        </a>{" "}
        finish upholstery and drapery: braids, ribbons and cords, plus decorative nails, buttons and
        threads.
      </p>

      <h2>Shortlisting materials for a project</h2>
      <ul>
        <li>Note the product name or colour code of each material you shortlist.</li>
        <li>
          Say where each material will be used, for example dining chairs, lounge seating or guest
          room drapery, so our team can confirm the options for that application.
        </li>
        <li>
          Many seating and bedroom pieces in the{" "}
          <Link href={pages.commercialFurniture.path}>furniture range</Link> are listed in several
          upholstery fabrics and leathers: include your preferred finish with the furniture
          reference.
        </li>
        <li>
          See every range on the <Link href={pages.materials.path}>materials page</Link>.
        </li>
      </ul>
    </>
  );
}
