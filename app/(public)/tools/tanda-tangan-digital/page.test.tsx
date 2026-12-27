import { describe, expect, it } from "bun:test";
import { renderToStaticMarkup } from "react-dom/server";
import { verifyPageContract } from "@/app/_test-utils/page-contract";
import { PUBLIC_ROUTES } from "@/lib/routes";
import DigitalSignaturePage from "./page";

describe("/tools/tanda-tangan-digital page", () => {
  it(
    "renders the route contract with canonical metadata",
    () =>
      verifyPageContract(
        "./app/(public)/tools/tanda-tangan-digital/page.tsx",
        PUBLIC_ROUTES.toolDetail("tanda-tangan-digital"),
        {}
      ),
    20000
  );

  it("renders signature canvas, ink controls, auto-crop toggle, and JSON-LD", async () => {
    const html = renderToStaticMarkup(await DigitalSignaturePage());
    expect(html).toContain("SoftwareApplication");
    expect(html).toContain("FAQPage");
    expect(html).toContain("Kanvas gambar tanda tangan digital");
    expect(html).toContain("Unduh PNG Transparan");
    expect(html).toContain("Auto-crop ruang kosong saat unduh");
    expect(html).toContain("tool-tanda-tangan-digital");
  });
});
