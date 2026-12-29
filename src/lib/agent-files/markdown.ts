import Link from "next/link";
import { Fragment, isValidElement, type ReactElement, type ReactNode } from "react";
import { site } from "@/config/site";
import type { FaqItem } from "@/lib/json-ld";

/** Blocks joined by blank lines; empty blocks are dropped. */
export function blocks(...parts: (string | false | null | undefined)[]): string {
  return parts.filter(Boolean).join("\n\n");
}

export function link(text: string, href: string): string {
  return `[${text}](${href})`;
}

export function bulletList(items: string[]): string {
  return items.map((item) => `- ${item}`).join("\n");
}

export function numberedList(items: string[]): string {
  return items.map((item, i) => `${i + 1}. ${item}`).join("\n");
}

/** A page's FAQ, as on the page: the heading, then each question and its answer. */
export function faqMarkdown(heading: string, items: FaqItem[]): string {
  return blocks(`## ${heading}`, ...items.map((item) => `### ${item.question}\n\n${item.answer}`));
}

/** YAML frontmatter. Values are written as JSON strings, which YAML reads as quoted strings. */
export function frontmatter(fields: Record<string, string | undefined>): string {
  const lines = Object.entries(fields)
    .filter((entry): entry is [string, string] => entry[1] !== undefined)
    .map(([key, value]) => `${key}: ${JSON.stringify(value)}`);
  return ["---", ...lines, "---"].join("\n");
}

/** Pushes every heading down by `levels`, so a page's text can sit inside a larger file. */
export function demoteHeadings(markdown: string, levels: number): string {
  return markdown.replace(/^(#{1,6}) /gm, (_, hashes: string) => `${"#".repeat(levels)}${hashes} `);
}

// React elements to Markdown, for content written as JSX (the Insights article
// bodies). Handles the plain HTML the bodies use: paragraphs, headings, lists,
// definition lists, tables, emphasis and links. Server components are called to get
// their output; next/link (a client component) is read from its props.

type Props = { children?: ReactNode; href?: unknown };
type Element = ReactElement<Props>;

const clientReference = Symbol.for("react.client.reference");

function isLinkComponent(type: unknown): boolean {
  return (
    type === Link ||
    (typeof type === "function" && (type as { $$typeof?: symbol }).$$typeof === clientReference)
  );
}

/** Flattens arrays and fragments and renders server components, leaving text and HTML elements. */
function expand(node: ReactNode): (string | Element)[] {
  if (node === null || node === undefined || typeof node === "boolean") return [];
  if (typeof node === "string" || typeof node === "number") return [String(node)];
  if (Array.isArray(node)) return node.flatMap(expand);
  if (!isValidElement<Props>(node)) return [];
  if (node.type === Fragment) return expand(node.props.children);
  if (typeof node.type === "function" && !isLinkComponent(node.type)) {
    return expand((node.type as (props: Props) => ReactNode)(node.props));
  }
  return [node];
}

function absolute(href: unknown): string {
  const value = String(href);
  return value.startsWith("/") ? new URL(value, site.url).toString() : value;
}

function inline(node: ReactNode): string {
  return expand(node)
    .map((part) => {
      if (typeof part === "string") return part;
      const children = inline(part.props.children);
      if (part.type === "a" || isLinkComponent(part.type)) {
        return link(children, absolute(part.props.href));
      }
      if (part.type === "strong" || part.type === "b") return `**${children}**`;
      if (part.type === "em" || part.type === "i") return `*${children}*`;
      if (part.type === "br") return "\n";
      return children;
    })
    .join("")
    .replace(/[ \t]+/g, " ");
}

function definitionList(node: ReactNode): string {
  const items: string[] = [];
  for (const part of expand(node)) {
    if (typeof part === "string") continue;
    const text = inline(part.props.children).trim();
    if (part.type === "dt") items.push(`- **${text}**`);
    else if (part.type === "dd" && items.length) items[items.length - 1] += `: ${text}`;
    else if (part.type === "div") items.push(...definitionList(part.props.children).split("\n"));
  }
  return items.join("\n");
}

/** A table as a GFM table, its caption first; the first row is the header row. */
function table(node: ReactNode): string {
  let caption = "";
  const rows: string[][] = [];
  const walk = (children: ReactNode) => {
    for (const part of expand(children)) {
      if (typeof part === "string") continue;
      if (part.type === "caption") caption = inline(part.props.children).trim();
      else if (part.type === "tr") {
        rows.push(
          expand(part.props.children)
            .filter((cell): cell is Element => typeof cell !== "string")
            .map((cell) => inline(cell.props.children).trim().replace(/\|/g, "\\|")),
        );
      } else walk(part.props.children);
    }
  };
  walk(node);
  if (!rows.length) return caption;
  const line = (cells: string[]) => `| ${cells.join(" | ")} |`;
  const [header, ...body] = rows;
  const lines = [line(header), line(header.map(() => "---")), ...body.map(line)];
  return blocks(caption, lines.join("\n"));
}

/** Converts JSX content to Markdown blocks. */
export function jsxToMarkdown(node: ReactNode): string {
  const out: string[] = [];
  for (const part of expand(node)) {
    if (typeof part === "string") {
      if (part.trim()) out.push(part.trim());
      continue;
    }
    const { children } = part.props;
    const listItems = () =>
      expand(children)
        .filter((item): item is Element => typeof item !== "string" && item.type === "li")
        .map((item) => inline(item.props.children).trim());
    switch (part.type) {
      case "h2":
        out.push(`## ${inline(children).trim()}`);
        break;
      case "h3":
        out.push(`### ${inline(children).trim()}`);
        break;
      case "h4":
        out.push(`#### ${inline(children).trim()}`);
        break;
      case "ul":
        out.push(bulletList(listItems()));
        break;
      case "ol":
        out.push(numberedList(listItems()));
        break;
      case "dl":
        out.push(definitionList(children));
        break;
      case "p":
        out.push(inline(children).trim());
        break;
      case "table":
        out.push(table(children));
        break;
      default:
        out.push(jsxToMarkdown(children));
    }
  }
  return blocks(...out);
}
