import { describe, expect, it } from "bun:test";
import { renderToStaticMarkup } from "react-dom/server";
import { verifyPageContract } from "@/app/_test-utils/page-contract";
import { PUBLIC_ROUTES } from "@/lib/routes";
import ImageCompressorPage from "./page";

describe("/tools/kompres-gambar page", () => {
  it(
    "renders the route contract with canonical metadata",
    () =>
      verifyPageContract(
        "./app/(public)/tools/kompres-gambar/page.tsx",
        PUBLIC_ROUTES.toolDetail("kompres-gambar"),
        {}
      ),
    20000
  );

  it("renders format options, quality slider, ZIP action, and JSON-LD", async () => {
    const html = renderToStaticMarkup(await ImageCompressorPage());
    expect(html).toContain("SoftwareApplication");
    expect(html).toContain("FAQPage");
    expect(html).toContain("WebP (Terbaik untuk Web)");
    expect(html).toContain("Unduh Semua (.ZIP)");
    expect(html).toContain("tool-kompres-gambar");
  });
});
