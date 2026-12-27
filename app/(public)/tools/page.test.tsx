import { describe, expect, it } from "bun:test";
import { renderToStaticMarkup } from "react-dom/server";
import { verifyPageContract } from "@/app/_test-utils/page-contract";
import { PUBLIC_ROUTES } from "@/lib/routes";
import ToolsPage from "./page";

describe("/tools directory page", () => {
  it(
    "renders the route contract with canonical metadata",
    () =>
      verifyPageContract(
        "./app/(public)/tools/page.tsx",
        PUBLIC_ROUTES.tools,
        {}
      ),
    20000
  );

  it("renders all 11 active tools and filters by category and search query", async () => {
    const allHtml = renderToStaticMarkup(
      await ToolsPage({ searchParams: Promise.resolve({}) })
    );
    expect(allHtml).toContain("Kalkulator Biaya Jualan");
    expect(allHtml).toContain("Hapus Latar Foto Produk");
    expect(allHtml).toContain("CV / Resume ATS Generator PDF Gratis");
    expect(allHtml).toContain("Cek SEO &amp; Meta Tag Website Gratis");
    expect(allHtml).toContain("Generator Meta Tag, OpenGraph");

    const websiteHtml = renderToStaticMarkup(
      await ToolsPage({
        searchParams: Promise.resolve({ category: "website" }),
      })
    );
    expect(websiteHtml).toContain("Cek SEO &amp; Meta Tag Website Gratis");
    expect(websiteHtml).toContain("Generator Meta Tag, OpenGraph");
    expect(websiteHtml).toContain("Reset filter");
    expect(websiteHtml).not.toContain("Kalkulator Biaya Jualan");

    const emptyHtml = renderToStaticMarkup(
      await ToolsPage({
        searchParams: Promise.resolve({ q: "tidak-ditemukan-xyz" }),
      })
    );
    expect(emptyHtml).toContain("Tool tidak ditemukan");
  });
});
