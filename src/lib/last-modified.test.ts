import { existsSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { indexablePages } from "@/config/pages";
import { locales } from "@/i18n/config";
import { lastModified, pageSources } from "@/lib/last-modified";

describe("sitemap lastmod", () => {
  it("dates every registered page from source files that exist", () => {
    for (const page of indexablePages) {
      for (const locale of locales) {
        for (const source of pageSources(page.path, locale)) {
          expect(existsSync(source), source).toBe(true);
        }
      }
    }
  });

  it("includes content kept outside the route folder", () => {
    expect(pageSources("/")).toEqual([
      "src/app/(en)/page.tsx",
      "src/app/(en)/home-view.tsx",
      "src/app/(en)/home-copy.ts",
    ]);
    expect(pageSources("/commercial-furniture/")).toContain("src/config/furniture.ts");
  });

  it("dates an Arabic page from its shared content and its own route", () => {
    expect(pageSources("/materials/", "ar")).toEqual(
      expect.arrayContaining(["src/app/(en)/materials/", "src/app/ar/materials/"]),
    );
  });

  it("returns the last commit date as an ISO 8601 timestamp", () => {
    // Uses a page whose sources include committed shared config.
    expect(lastModified("/commercial-furniture/")).toMatch(
      /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(Z|[+-]\d{2}:\d{2})$/,
    );
  });

  it("is undefined for files with no commits, rather than a guessed date", () => {
    expect(lastModified("/no-such-page/")).toBeUndefined();
  });
});
