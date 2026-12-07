import { describe, expect, it } from "vitest";
import { eventForHref, eventForPath } from "./analytics";

describe("eventForHref", () => {
  it("recognises messenger, Instagram and phone links", () => {
    expect(eventForHref("https://t.me/svetlana_delyagina?text=hi")).toBe("click_telegram");
    expect(eventForHref("https://wa.me/995591908936")).toBe("click_whatsapp");
    expect(eventForHref("https://www.instagram.com/da_vinchi.hair/")).toBe("click_instagram");
    expect(eventForHref("tel:+995591908936")).toBe("click_phone");
  });

  it("ignores internal and unrelated links", () => {
    expect(eventForHref("/ru/catalog/")).toBeNull();
    expect(eventForHref("https://example.com")).toBeNull();
  });
});

describe("eventForPath", () => {
  it("maps key pages to view events", () => {
    expect(eventForPath("/product/bio-tape-slavic-straight")).toEqual({
      event: "view_product",
      params: { product_slug: "bio-tape-slavic-straight" },
    });
    expect(eventForPath("/wholesale")?.event).toBe("view_wholesale");
    expect(eventForPath("/academy/online")?.event).toBe("view_academy");
    expect(eventForPath("/catalog/hair")).toBeNull();
  });
});
