import { describe, expect, it } from "bun:test";
import { renderToStaticMarkup } from "react-dom/server";
import { verifyPageContract } from "@/app/_test-utils/page-contract";
import { PUBLIC_ROUTES } from "@/lib/routes";
import WaQrGeneratorPage from "./page";

describe("/tools/generator-link-wa-qr page", () => {
  it(
    "renders the route contract with canonical metadata",
    () =>
      verifyPageContract(
        "./app/(public)/tools/generator-link-wa-qr/page.tsx",
        PUBLIC_ROUTES.toolDetail("generator-link-wa-qr"),
        {}
      ),
    20000
  );

  it("renders WhatsApp/QR controls, preview, and SEO JSON-LD", async () => {
    const html = renderToStaticMarkup(await WaQrGeneratorPage());
    expect(html).toContain("SoftwareApplication");
    expect(html).toContain("FAQPage");
    expect(html).toContain("Nomor WhatsApp Bisnis");
    expect(html).toContain("https://wa.me/6281234567890");
    expect(html).toContain("tool-generator-link-wa-qr");
  });
});
