import type { Metadata } from "next";
import Link from "next/link";
import { catalogueUrl } from "@/config/catalogue";
import { articles } from "@/config/insights";
import { pages } from "@/config/pages";
import { site, whatsappHref } from "@/config/site";
import type { FaqItem } from "@/lib/json-ld";
import { pageMetadata } from "@/lib/seo";
import { ArticleLayout } from "@/components/article-layout";

const article = articles.find((a) => a.path === "/insights/how-to-brief-a-project-quotation/")!;

export const metadata: Metadata = pageMetadata(article);

const { contact } = site;

const faq: FaqItem[] = [
  {
    question: "Do I need product references to request a quotation?",
    answer:
      "No. References from the catalogue speed things up, but you can describe the product types and your requirements instead, and our team will identify suitable products and materials.",
  },
  {
    question: "Can I send drawings with my brief?",
    answer:
      "Yes. Drawings and product references help our team understand the project. Send them by WhatsApp or email, or mention them in the contact form.",
  },
  {
    question: "Are prices shown before I request a quotation?",
    answer:
      "No. BigTree does not publish prices online. Pricing is confirmed per project in a quotation.",
  },
];

export default function HowToBriefPage() {
  return (
    <ArticleLayout article={article} faq={faq}>
      <p>
        A clear brief is the quickest route to an accurate quotation. Whether you are furnishing a
        hotel, a restaurant or an office in the UAE or elsewhere in the GCC, the same handful of
        details lets BigTree&apos;s team understand the project, confirm specifications and match
        products without a long back and forth.
      </p>

      <h2>What to include in your brief</h2>
      <ul>
        <li>
          <strong>Project type:</strong> hotel, serviced apartments, restaurant, café, office or
          another commercial space, and the areas you are furnishing.
        </li>
        <li>
          <strong>Product categories:</strong> for example seating, tables, drapery, upholstery
          fabrics, leathers, lighting or rugs.
        </li>
        <li>
          <strong>Product references,</strong> if you have them: product names or colour codes from
          the catalogue.
        </li>
        <li>
          <strong>Quantities</strong> for each product.
        </li>
        <li>
          <strong>Project city and country.</strong>
        </li>
        <li>
          <strong>Requirements:</strong> finishes, upholstery, sizes and anything your design
          specifies.
        </li>
        <li>
          <strong>Preferred delivery date.</strong>
        </li>
      </ul>
      <p>Drawings and product references help, but they are not required to start.</p>

      <h2>Use references from the BigTree catalogue</h2>
      <p>
        Every product in the{" "}
        <a href={`${site.groupWebsite}/`} target="_blank" rel="noopener">
          BigTree catalogue
        </a>{" "}
        has a name, and fabrics and leathers are listed under a product name or colour code. Noting
        these as you browse removes any doubt about which item you mean. Start from the{" "}
        <a href={`${catalogueUrl}/furniture/`} target="_blank" rel="noopener">
          furniture catalogue
        </a>{" "}
        or the{" "}
        <a href={`${catalogueUrl}/fabrics/`} target="_blank" rel="noopener">
          fabrics
        </a>
        ,{" "}
        <a href={`${catalogueUrl}/leathers/`} target="_blank" rel="noopener">
          leathers
        </a>{" "}
        and{" "}
        <a href={`${catalogueUrl}/lighting/`} target="_blank" rel="noopener">
          lighting
        </a>{" "}
        ranges, or see an overview of{" "}
        <Link href={pages.commercialFurniture.path}>commercial furniture</Link> and{" "}
        <Link href={pages.materials.path}>materials</Link> on this site.
      </p>

      <h2>Choose how to send it</h2>
      <ul>
        <li>
          <strong>WhatsApp:</strong>{" "}
          <a href={whatsappHref() ?? pages.contact.path} target="_blank" rel="noopener">
            {contact.whatsapp}
          </a>
          , the fastest route to a quotation.
        </li>
        <li>
          <strong>Contact form:</strong> the <Link href={pages.contact.path}>enquiry form</Link>{" "}
          gives every request a reference number.
        </li>
        <li>
          <strong>Phone:</strong>{" "}
          <a href={`tel:${contact.phone?.replace(/\s/g, "")}`}>{contact.phone}</a>
        </li>
        <li>
          <strong>Email:</strong> <a href={`mailto:${contact.email}`}>{contact.email}</a>
        </li>
      </ul>

      <h2>Not sure of quantities yet?</h2>
      <p>
        For café, restaurant, hotel and office projects, the{" "}
        <Link href={pages.estimator.path}>project estimator</Link> takes the industry, quantity and
        style, and our team follows up with an estimate and the product specifications.
      </p>

      <h2>What happens next</h2>
      <ol>
        <li>
          <strong>We review your brief.</strong> Our team checks your requirements and confirms the
          specifications.
        </li>
        <li>
          <strong>We match products.</strong> We identify suitable products and materials for your
          project.
        </li>
        <li>
          <strong>You receive a quotation.</strong> We follow up with options and a project
          quotation. Pricing is always confirmed per project.
        </li>
      </ol>

      <h2>CAD, 3D and specification files</h2>
      <p>
        Designers and architects can request DWG, SKP, RFA and PDF specification files for design
        development through the <Link href={pages.cad.path}>CAD and 3D request form</Link>. Our
        sales team emails the files.
      </p>
    </ArticleLayout>
  );
}
