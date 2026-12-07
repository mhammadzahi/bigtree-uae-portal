import { existsSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { indexablePages } from "@/config/pages";
import { lastModified, pageSources } from "@/lib/last-modified";

describe("sitemap lastmod", () => {
  it("dates every registered page from source files that exist", () => {
    for (const page of indexablePages) {
      for (const source of pageSources(page.path)) expect(existsSync(source), source).toBe(true);
    }
  });

  it("includes content kept outside the route folder", () => {
    expect(pageSources("/")).toEqual(["src/app/page.tsx"]);
    expect(pageSources("/commercial-furniture/")).toContain("src/config/furniture.ts");
  });

  it("returns the last commit date as an ISO 8601 timestamp", () => {
    expect(lastModified("/")).toMatch(/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(Z|[+-]\d{2}:\d{2})$/);
  });

  it("is undefined for files with no commits, rather than a guessed date", () => {
    expect(lastModified("/no-such-page/")).toBeUndefined();
  });
});
