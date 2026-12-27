import { describe, expect, it } from "bun:test";
import {
  buildWhatsAppLink,
  normalizeCustomUrl,
  normalizeIndonesianPhone,
} from "./whatsapp-link";

describe("whatsapp-link utilities", () => {
  it("normalizes Indonesian phone formats into international 62 digits", () => {
    expect(normalizeIndonesianPhone("0812-3456-7890")).toBe("6281234567890");
    expect(normalizeIndonesianPhone("+62 812 3456 7890")).toBe("6281234567890");
    expect(normalizeIndonesianPhone("81234567890")).toBe("6281234567890");
    expect(normalizeIndonesianPhone("6281234567890")).toBe("6281234567890");
  });

  it("rejects invalid phone numbers", () => {
    expect(normalizeIndonesianPhone("")).toBeNull();
    expect(normalizeIndonesianPhone("0812abc")).toBeNull();
    expect(normalizeIndonesianPhone("0812")).toBeNull();
  });

  it("builds wa.me link with encoded message", () => {
    const res = buildWhatsAppLink("0812-3456-7890", "Halo Aldera!");
    expect(res).toEqual({
      ok: true,
      normalizedPhone: "6281234567890",
      url: "https://wa.me/6281234567890?text=Halo%20Aldera!",
    });

    const noMsg = buildWhatsAppLink("0812-3456-7890", "   ");
    expect(noMsg).toEqual({
      ok: true,
      normalizedPhone: "6281234567890",
      url: "https://wa.me/6281234567890",
    });
  });

  it("normalizes custom URLs and blocks unsafe schemes", () => {
    const withAutoHttps = normalizeCustomUrl("aldera.tech/portfolio");
    expect(withAutoHttps).toEqual({
      ok: true,
      url: "https://aldera.tech/portfolio",
    });

    expect(normalizeCustomUrl("javascript:alert(1)").ok).toBe(false);
    expect(normalizeCustomUrl("data:text/html,hi").ok).toBe(false);
    expect(normalizeCustomUrl("localhost").ok).toBe(false);
    expect(normalizeCustomUrl("").ok).toBe(false);
  });
});
