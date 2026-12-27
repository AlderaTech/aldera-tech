import { describe, expect, it } from "bun:test";
import { analyzeSeoHtml } from "./seo-html-analyzer";

describe("analyzeSeoHtml", () => {
  it("scores a fully optimized HTTPS page at 100", () => {
    const html = `<!doctype html><html lang="id"><head>
      <title>Jasa Pembuatan Website Cepat &amp; Modern — Aldera Tech</title>
      <meta name="description" content="Bangun website bisnis, toko online, dan aplikasi web modern yang cepat, aman, serta siap bersaing di halaman pertama Google bersama tim kami." />
      <meta name="viewport" content="width=device-width, initial-scale=1" />
      <link rel="canonical" href="https://aldera.tech/" />
      <meta property="og:title" content="Aldera Tech" />
      <meta property="og:description" content="Partner teknologi modern" />
      <meta property="og:image" content="https://aldera.tech/og.png" />
      <script type="application/ld+json">{"@context":"https://schema.org"}</script>
    </head><body><h1>Judul Utama</h1><h2>Subbagian</h2><img src="/hero.webp" alt="Hero" /></body></html>`;

    const report = analyzeSeoHtml(html, "https://aldera.tech/", 200, 180);
    expect(report.score).toBe(100);
    expect(report.title).toBe(
      "Jasa Pembuatan Website Cepat & Modern — Aldera Tech"
    );
    expect(report.imagesMissingAlt).toBe(0);
    expect(report.jsonLdCount).toBe(1);
  });

  it("flags missing critical SEO elements on bare HTTP pages", () => {
    const html = `<html><body><img src="/a.jpg" /><img src="/b.jpg" alt="" /></body></html>`;
    const report = analyzeSeoHtml(html, "http://contoh.id/", 200, 3200);

    expect(report.isHttps).toBe(false);
    expect(report.score).toBeLessThan(30);
    expect(report.h1Count).toBe(0);
    expect(report.totalImages).toBe(2);
    expect(report.imagesMissingAlt).toBe(1);
    expect(report.checks.find((c) => c.id === "title")?.status).toBe("fail");
    expect(report.checks.find((c) => c.id === "https")?.status).toBe("fail");
    expect(report.checks.find((c) => c.id === "response-time")?.status).toBe(
      "fail"
    );
  });
});
