import { describe, expect, it } from "bun:test";
import {
  matchToolsForBlogPost,
  rankBlogPostsForTool,
  type RelatedBlogSummary,
} from "./tool-blog-matching";
import { getFreeToolBySlug } from "./tools-registry";

describe("tool-blog-matching", () => {
  it("matches SEO tools for SEO blog posts and marketplace tools for UMKM posts", () => {
    const seoMatches = matchToolsForBlogPost({
      title: "Cara Optimasi Meta Tag dan OpenGraph Website Next.js",
      excerpt: "Tingkatkan audit SEO halaman bisnis Anda.",
      categorySlug: "seo",
    });
    expect(seoMatches.length).toBe(3);
    expect(seoMatches.slice(0, 2).map((t) => t.slug)).toContain(
      "generator-meta-tag"
    );
    expect(seoMatches.slice(0, 2).map((t) => t.slug)).toContain(
      "cek-seo-website"
    );

    const umkmMatches = matchToolsForBlogPost({
      title: "Strategi Hitung Potongan Admin Shopee dan Margin Produk",
      excerpt: "Panduan kalkulator HPP untuk seller marketplace.",
      categorySlug: "bisnis",
    });
    expect(umkmMatches[0]?.slug).toBe("kalkulator-biaya-jualan");
  });

  it("falls back cleanly to 3 tools for unrelated blog topics", () => {
    const generic = matchToolsForBlogPost({
      title: "Cerita Tim di Balik Layar",
      excerpt: "Pengalaman kolaborasi remote.",
    });
    expect(generic.length).toBe(3);
  });

  it("ranks matching published blog posts first and never fabricates posts when empty", () => {
    const seoTool = getFreeToolBySlug("cek-seo-website");
    expect(seoTool).toBeDefined();
    if (!seoTool) return;

    expect(rankBlogPostsForTool([], seoTool)).toEqual([]);

    const posts: RelatedBlogSummary[] = [
      {
        id: "1",
        slug: "cerita-kantor",
        title: "Budaya Kerja Remote",
        excerpt: "Tips kolaborasi harian tim.",
        publishedAt: new Date("2026-12-10"),
        categoryName: "Tim",
      },
      {
        id: "2",
        slug: "panduan-audit-seo",
        title: "Panduan Audit SEO dan Meta Tag Website Bisnis",
        excerpt: "Cek OpenGraph dan kecepatan website Anda.",
        publishedAt: new Date("2026-11-01"),
        categoryName: "SEO",
      },
    ];

    const ranked = rankBlogPostsForTool(posts, seoTool, 2);
    expect(ranked[0]?.slug).toBe("panduan-audit-seo");
  });
});
