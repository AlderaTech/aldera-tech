import { describe, expect, it } from "bun:test";
import {
  filterFreeTools,
  getFeaturedTools,
  getFreeToolBySlug,
  getFreeTools,
  getRelatedTools,
  getToolCountByCategory,
} from "./tools-registry";

describe("tools-registry", () => {
  it("returns all 11 active free tools with unique slugs and valid FAQ/CTA", () => {
    const tools = getFreeTools();
    expect(tools.length).toBe(11);

    const slugs = new Set(tools.map((tool) => tool.slug));
    expect(slugs.size).toBe(tools.length);

    for (const tool of tools) {
      expect(tool.faq.length).toBeGreaterThanOrEqual(2);
      expect(tool.cta.primaryHref).toContain("source=tool-");
    }
  });

  it("finds tool by slug and prioritizes same-category related tools up to limit", () => {
    const tool = getFreeToolBySlug("cek-seo-website");
    expect(tool?.shortTitle).toBe("Cek SEO Website");
    expect(getFreeToolBySlug("non-existent")).toBeUndefined();

    const related = getRelatedTools("cek-seo-website");
    expect(related.length).toBe(3);
    expect(related.some((t) => t.slug === "cek-seo-website")).toBe(false);
    expect(related[0]?.slug).toBe("generator-meta-tag");
  });

  it("filters by category and search query accurately", () => {
    expect(filterFreeTools({ category: "bisnis" }).map((t) => t.slug)).toEqual([
      "kalkulator-biaya-jualan",
    ]);
    expect(filterFreeTools({ category: "media" }).map((t) => t.slug)).toEqual([
      "hapus-latar-foto",
      "kompres-gambar",
      "watermark-foto",
    ]);
    expect(filterFreeTools({ category: "dokumen" }).map((t) => t.slug)).toEqual(
      [
        "generator-invoice",
        "cv-generator",
        "generator-privacy-policy",
        "tanda-tangan-digital",
      ]
    );
    expect(filterFreeTools({ category: "website" }).map((t) => t.slug)).toEqual(
      ["cek-seo-website", "generator-meta-tag"]
    );
    expect(filterFreeTools({ category: "all" }).length).toBe(11);
    expect(filterFreeTools({ q: "resume" }).map((t) => t.slug)).toEqual([
      "cv-generator",
    ]);
    expect(filterFreeTools({ q: "opengraph" }).map((t) => t.slug)).toEqual([
      "cek-seo-website",
      "generator-meta-tag",
    ]);
    expect(filterFreeTools({ q: "tidak-ada-tool" })).toEqual([]);
  });

  it("returns featured tools and accurate counts per category", () => {
    const featured = getFeaturedTools(6);
    expect(featured.length).toBe(6);
    expect(featured.map((t) => t.slug)).toContain("hapus-latar-foto");
    expect(featured.map((t) => t.slug)).toContain("cek-seo-website");

    const counts = getToolCountByCategory();
    expect(counts).toEqual({
      bisnis: 1,
      media: 3,
      dokumen: 4,
      marketing: 1,
      website: 2,
    });
  });
});
