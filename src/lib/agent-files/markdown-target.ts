/**
 * Request header that src/proxy.ts sets to hand a page's Markdown version to the
 * beforeFiles rewrite in next.config.ts, e.g. "ar/materials" for /md/ar/materials/.
 * Shared by both files; the proxy's matcher repeats it as a literal, because
 * Next.js reads the matcher at build time. No imports: next.config.ts loads it.
 */
export const MARKDOWN_TARGET_HEADER = "x-bt-markdown-target";
