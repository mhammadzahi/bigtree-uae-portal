import { site } from "@/config/site";

/** Public paths of the agent files, also linked from public/llms.txt. */
export const agentFilePaths = {
  agents: "/AGENTS.md",
  agentsLowercase: "/agents.md",
  llms: "/llms.txt",
  llmsFull: "/llms-full.txt",
  sitemap: "/sitemap.md",
  auth: "/auth.md",
  ai: "/ai.txt",
  security: "/.well-known/security.txt",
} as const;

export const fileUrl = (path: string) => new URL(path, site.url).toString();

/** A text response for an agent file: never indexed, links followed. */
export function agentFileResponse(
  body: string,
  type: "markdown" | "text",
  options: { status?: number; canonical?: string } = {},
): Response {
  const headers = new Headers({
    "Content-Type": `${type === "markdown" ? "text/markdown" : "text/plain"}; charset=utf-8`,
    "X-Robots-Tag": "noindex, follow",
    // next.config.ts headers do not reach responses sent from src/proxy.ts (the .md 404).
    "X-Content-Type-Options": "nosniff",
  });
  if (options.canonical) headers.set("Link", `<${options.canonical}>; rel="canonical"`);
  return new Response(body, { status: options.status ?? 200, headers });
}

/** Answer for unknown .md paths. Kept free of other modules, as src/proxy.ts sends it. */
export function notFoundMarkdown(): string {
  return `${[
    "# Page not found",
    "There is no Markdown page at this address.",
    `See [sitemap.md](${fileUrl(agentFilePaths.sitemap)}) for every page and its Markdown version, or [llms.txt](${fileUrl(agentFilePaths.llms)}) for a summary of the site.`,
  ].join("\n\n")}\n`;
}
