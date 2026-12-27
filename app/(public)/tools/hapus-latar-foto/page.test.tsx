import { describe, expect, it } from "bun:test";
import { renderToStaticMarkup } from "react-dom/server";
import { verifyPageContract } from "@/app/_test-utils/page-contract";
import { PUBLIC_ROUTES } from "@/lib/routes";
import BackgroundRemoverPage from "./page";

describe("/tools/hapus-latar-foto page", () => {
  it(
    "renders the route contract with canonical metadata",
    () =>
      verifyPageContract(
        "./app/(public)/tools/hapus-latar-foto/page.tsx",
        PUBLIC_ROUTES.toolDetail("hapus-latar-foto"),
        {}
      ),
    20000
  );

  it("renders upload dropzone, AI model selector, color presets, and JSON-LD", async () => {
    const html = renderToStaticMarkup(await BackgroundRemoverPage());
    expect(html).toContain("SoftwareApplication");
    expect(html).toContain("FAQPage");
    expect(html).toContain("Mode Model AI");
    expect(html).toContain("Putih Katalog");
    expect(html).toContain("Merah Pasfoto");
    expect(html).toContain("tool-hapus-latar-foto");
  });
});
