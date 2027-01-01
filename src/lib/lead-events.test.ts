import { describe, expect, it } from "vitest";
import {
  clickLeadEvent,
  contactLinkEvent,
  linkLocation,
  pageLanguage,
  pushLeadEvent,
  shouldCountContactLead,
} from "@/lib/lead-events";

/** A minimal stand-in for an <a> element inside the given landmark. */
function fakeLink(href: string, landmark: "header" | "footer" | "main") {
  const link = {
    getAttribute: (name: string) => (name === "href" ? href : null),
    closest: (selector: string) => (selector === "a[href]" || selector === landmark ? link : null),
  };
  return link as unknown as EventTarget;
}

function memoryStorage() {
  const data = new Map<string, string>();
  return {
    getItem: (key: string) => data.get(key) ?? null,
    setItem: (key: string, value: string) => void data.set(key, value),
  };
}

describe("contactLinkEvent", () => {
  it("recognises WhatsApp, phone and email links", () => {
    expect(contactLinkEvent("https://wa.me/971527274926")).toBe("whatsapp_click");
    expect(contactLinkEvent("https://wa.me/971527274926?text=Hello")).toBe("whatsapp_click");
    expect(contactLinkEvent("https://api.whatsapp.com/send?phone=1")).toBe("whatsapp_click");
    expect(contactLinkEvent("tel:+97143413334")).toBe("phone_click");
    expect(contactLinkEvent("mailto:info@bigtree-group.com")).toBe("email_click");
  });

  it("ignores every other link", () => {
    for (const href of [
      "/contact/",
      "https://bigtree-group.com/",
      "#main",
      "",
      "https://wa.me.evil.test/",
    ]) {
      expect(contactLinkEvent(href)).toBeNull();
    }
  });
});

describe("clickLeadEvent", () => {
  it("sends the link type, location and page language, and nothing from the link itself", () => {
    const event = clickLeadEvent(
      fakeLink("https://wa.me/971527274926?text=Email%3A%20a%40b.c", "footer"),
      "ar",
    );
    expect(event).toEqual({
      event: "whatsapp_click",
      link_location: "footer",
      page_language: "ar",
    });
    expect(JSON.stringify(event)).not.toMatch(/wa\.me|a%40b|971527274926/);
  });

  it("reads the location from the landmark around the link", () => {
    expect(clickLeadEvent(fakeLink("tel:+97143413334", "header"), "en")?.link_location).toBe(
      "header",
    );
    expect(clickLeadEvent(fakeLink("mailto:x@y.z", "main"), "en")?.link_location).toBe("content");
  });

  it("returns null for clicks outside contact links", () => {
    expect(clickLeadEvent(fakeLink("/materials/", "main"), "en")).toBeNull();
    expect(clickLeadEvent(null, "en")).toBeNull();
    expect(clickLeadEvent({} as EventTarget, "en")).toBeNull();
  });
});

describe("linkLocation and pageLanguage", () => {
  it("treats a <header> inside <main> as page content", () => {
    const inArticleHeader = {
      closest: (sel: string) => (sel === "main" || sel === "header" ? {} : null),
    };
    expect(linkLocation(inArticleHeader)).toBe("content");
  });

  it("defaults to content and English", () => {
    expect(linkLocation({ closest: () => null })).toBe("content");
    expect(pageLanguage("ar")).toBe("ar");
    expect(pageLanguage("en")).toBe("en");
    expect(pageLanguage(undefined)).toBe("en");
  });
});

describe("shouldCountContactLead", () => {
  const ref = "BT-270101-K7Q2XM";

  it("counts a valid reference once per browser", () => {
    const storage = memoryStorage();
    expect(shouldCountContactLead(ref, storage)).toBe(true);
    expect(shouldCountContactLead(ref, storage)).toBe(false); // refresh
    expect(shouldCountContactLead("BT-270101-K7Q2XN", storage)).toBe(true); // another enquiry
  });

  it("never counts a direct visit or a malformed reference", () => {
    const storage = memoryStorage();
    for (const value of [
      undefined,
      "",
      "abc",
      "BT-270101-K7Q2X",
      "BT-270101-K7Q2XM<",
      ["BT-270101-K7Q2XM"],
    ]) {
      expect(shouldCountContactLead(value, storage)).toBe(false);
    }
  });

  it("still counts, without throwing, when storage is blocked or corrupt", () => {
    const blocked = {
      getItem: () => {
        throw new Error("SecurityError");
      },
      setItem: () => {
        throw new Error("SecurityError");
      },
    };
    expect(shouldCountContactLead(ref, blocked)).toBe(true);
    expect(shouldCountContactLead(ref, null)).toBe(true);
    const corrupt = memoryStorage();
    corrupt.setItem("bt_leads_counted", "{not json");
    expect(shouldCountContactLead(ref, corrupt)).toBe(true);
  });
});

describe("pushLeadEvent", () => {
  it("creates the data layer if needed and pushes one event", () => {
    const target: { dataLayer?: unknown[] } = {};
    pushLeadEvent({ event: "generate_lead", form_name: "cad", page_language: "en" }, target);
    expect(target.dataLayer).toEqual([
      { event: "generate_lead", form_name: "cad", page_language: "en" },
    ]);
  });
});
