import { describe, expect, it } from "bun:test";
import { renderToStaticMarkup } from "react-dom/server";
import { verifyPageContract } from "@/app/_test-utils/page-contract";
import { PUBLIC_ROUTES } from "@/lib/routes";
import SeoCheckerPage from "./page";

describe("/tools/cek-seo-website page", () => {
  it(
    "renders the route contract with canonical metadata",
    () =>
      verifyPageContract(
        "./app/(public)/tools/cek-seo-website/page.tsx",
        PUBLIC_ROUTES.toolDetail("cek-seo-website"),
        {}
      ),
    20000
  );

  it("renders URL input, quick test button, SEO JSON-LD, and conversion CTA", async () => {
    const html = renderToStaticMarkup(await SeoCheckerPage());
    expect(html).toContain("SoftwareApplication");
    expect(html).toContain("FAQPage");
    expect(html).toContain("Masukkan URL Website Publik");
    expect(html).toContain("Periksa SEO");
    expect(html).toContain("Gratis · Audit Real-Time");
    expect(html).toContain("tool-cek-seo-website");
  });
});
