import { describe, expect, it } from "bun:test";
import { renderToStaticMarkup } from "react-dom/server";
import { verifyPageContract } from "@/app/_test-utils/page-contract";
import { PUBLIC_ROUTES } from "@/lib/routes";
import SellingCalculatorPage from "./page";

describe("/tools/kalkulator-biaya-jualan page", () => {
  it(
    "renders the route contract with canonical metadata",
    () =>
      verifyPageContract(
        "./app/(public)/tools/kalkulator-biaya-jualan/page.tsx",
        PUBLIC_ROUTES.toolDetail("kalkulator-biaya-jualan"),
        {}
      ),
    20000
  );

  it("renders calculator controls, SEO JSON-LD, and conversion CTA", async () => {
    const html = renderToStaticMarkup(await SellingCalculatorPage());
    expect(html).toContain("SoftwareApplication");
    expect(html).toContain("FAQPage");
    expect(html).toContain("HPP / Modal Produk");
    expect(html).toContain("Rekomendasi Harga Jual");
    expect(html).toContain("tool-kalkulator-biaya-jualan");
  });
});
