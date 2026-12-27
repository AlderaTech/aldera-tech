import { describe, expect, it } from "bun:test";
import { renderToStaticMarkup } from "react-dom/server";
import { verifyPageContract } from "@/app/_test-utils/page-contract";
import { PUBLIC_ROUTES } from "@/lib/routes";
import InvoiceGeneratorPage from "./page";

describe("/tools/generator-invoice page", () => {
  it(
    "renders the route contract with canonical metadata",
    () =>
      verifyPageContract(
        "./app/(public)/tools/generator-invoice/page.tsx",
        PUBLIC_ROUTES.toolDetail("generator-invoice"),
        {}
      ),
    20000
  );

  it("renders invoice form, live preview, download CTA, and SEO JSON-LD", async () => {
    const html = renderToStaticMarkup(await InvoiceGeneratorPage());
    expect(html).toContain("SoftwareApplication");
    expect(html).toContain("FAQPage");
    expect(html).toContain("Unduh PDF Gratis");
    expect(html).toContain("Pratinjau dokumen invoice");
    expect(html).toContain("tool-generator-invoice");
  });
});
