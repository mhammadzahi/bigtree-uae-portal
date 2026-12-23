import { existsSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { collections } from "@/config/collections";
import { isLive } from "@/config/pages";
import { site } from "@/config/site";
import { shareImages } from "@/config/share-images";

describe("collections", () => {
  it("each have a live page in English and Arabic, and a share image", () => {
    for (const c of collections) {
      expect(c.path).toBe(`/collections/${c.key}/`);
      expect(isLive(c.path)).toBe(true);
      expect(existsSync(`src/app/(en)${c.path}page.tsx`), c.path).toBe(true);
      expect(existsSync(`src/app/ar${c.path}page.tsx`), c.path).toBe(true);
      expect(shareImages[c.path], c.path).toBeDefined();
    }
  });

  it("show a sample of products, never the full list, each linked to the catalogue", () => {
    for (const c of collections) {
      expect(c.samples.length).toBeGreaterThan(0);
      expect(c.samples.length).toBeLessThanOrEqual(12);
      expect(new Set(c.samples.map((s) => s.key)).size).toBe(c.samples.length);
      for (const sample of c.samples) {
        expect(sample.href.startsWith(`${site.groupWebsite}/product/`), sample.href).toBe(true);
        expect(sample.ar.title).toBe(sample.title); // Product names are not translated.
      }
      expect(c.catalogueHref.startsWith(`${site.groupWebsite}/`)).toBe(true);
    }
  });

  it("have the same number of facts, product types and questions in both languages", () => {
    for (const c of collections) {
      expect(c.ar.facts).toHaveLength(c.facts.length);
      expect(c.ar.types).toHaveLength(c.types.length);
      expect(c.ar.faq).toHaveLength(c.faq.length);
    }
  });
});
