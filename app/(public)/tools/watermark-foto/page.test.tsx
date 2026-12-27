import { describe, expect, it } from "bun:test";
import { renderToStaticMarkup } from "react-dom/server";
import { verifyPageContract } from "@/app/_test-utils/page-contract";
import { PUBLIC_ROUTES } from "@/lib/routes";
import WatermarkPhotoPage from "./page";

describe("/tools/watermark-foto page", () => {
  it(
    "renders the route contract with canonical metadata",
    () =>
      verifyPageContract(
        "./app/(public)/tools/watermark-foto/page.tsx",
        PUBLIC_ROUTES.toolDetail("watermark-foto"),
        {}
      ),
    20000
  );

  it("renders text/logo modes, diagonal pattern, preview, and JSON-LD", async () => {
    const html = renderToStaticMarkup(await WatermarkPhotoPage());
    expect(html).toContain("SoftwareApplication");
    expect(html).toContain("FAQPage");
    expect(html).toContain("Pola Diagonal");
    expect(html).toContain("Logo PNG");
    expect(html).toContain("tool-watermark-foto");
  });
});
