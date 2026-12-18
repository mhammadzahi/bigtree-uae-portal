/**
 * True when an Accept header ranks text/markdown above text/html, by q-value,
 * with exact types taking precedence over text/* and *\/*. A tie keeps HTML.
 */
export function prefersMarkdown(accept: string): boolean {
  const ranges = accept.split(",").map((part) => {
    const [type = "", ...params] = part.toLowerCase().split(";");
    const q = params.map((p) => p.trim()).find((p) => p.startsWith("q="));
    const value = q ? Number(q.slice(2)) : 1;
    return { type: type.trim(), q: Number.isFinite(value) ? value : 0 };
  });
  const quality = (mime: string) => {
    const range =
      ranges.find((r) => r.type === mime) ??
      ranges.find((r) => r.type === `${mime.split("/")[0]}/*`) ??
      ranges.find((r) => r.type === "*/*");
    return range?.q ?? 0;
  };
  return quality("text/markdown") > quality("text/html");
}
