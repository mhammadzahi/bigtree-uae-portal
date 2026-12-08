import { describe, expect, it } from "vitest";
import { cadRequestEmail } from "@/lib/cad/email";
import { cadRequestSchema } from "@/lib/cad/schema";

const valid = {
  fullName: "  Layla   Haddad ",
  company: "Haddad\nInteriors",
  email: "layla@studio.ae",
  phoneCountry: "AE",
  phone: "052 727 4926",
  role: "architect",
  project: "  ",
  formats: ["dwg", "rfa", "dwg"],
  products: "Armchair – Zena 15 Fabric\nSide Table S – Beige",
};

describe("cadRequestSchema", () => {
  it("normalizes a valid request", () => {
    expect(cadRequestSchema.parse(valid)).toEqual({
      fullName: "Layla Haddad",
      company: "Haddad Interiors", // newline collapsed: can't reach email headers
      email: "layla@studio.ae",
      phone: "+971527274926",
      role: "architect",
      project: null,
      formats: ["dwg", "rfa"],
      products: "Armchair – Zena 15 Fabric\nSide Table S – Beige",
    });
  });

  it("requires at least one known format and a product list", () => {
    const result = cadRequestSchema.safeParse({ ...valid, formats: [], products: " " });
    const fields = result.error!.issues.map((issue) => issue.path[0]);
    expect(fields).toEqual(expect.arrayContaining(["formats", "products"]));
    expect(cadRequestSchema.safeParse({ ...valid, formats: ["exe"] }).success).toBe(false);
  });

  it("rejects an invalid phone number on the phone field", () => {
    const result = cadRequestSchema.safeParse({ ...valid, phone: "12" });
    expect(result.error?.issues[0]?.path).toEqual(["phone"]);
  });
});

describe("cadRequestEmail", () => {
  it("lists the formats and products, and replies to the client", () => {
    const email = cadRequestEmail(
      cadRequestSchema.parse(valid),
      "BT-TEST3",
      new Date("2026-12-06T10:05:00Z"),
    );
    expect(email.subject).toBe("CAD and 3D request BT-TEST3 from Haddad Interiors (DWG, RFA)");
    expect(email.replyTo).toBe("layla@studio.ae");
    expect(email.text).toContain("File formats: DWG, RFA");
    expect(email.text).toContain("Role: Architect");
    expect(email.text).toContain("Project: (not provided)");
    expect(email.text).toContain("Side Table S – Beige");
  });
});
