import { describe, expect, it } from "bun:test";
import { renderToStaticMarkup } from "react-dom/server";
import { verifyPageContract } from "@/app/_test-utils/page-contract";
import { PUBLIC_ROUTES } from "@/lib/routes";
import LegalGeneratorPage from "./page";

describe("/tools/generator-privacy-policy page", () => {
  it(
    "renders the route contract with canonical metadata",
    () =>
      verifyPageContract(
        "./app/(public)/tools/generator-privacy-policy/page.tsx",
        PUBLIC_ROUTES.toolDetail("generator-privacy-policy"),
        {}
      ),
    20000
  );

  it("renders legal wizard controls, UU PDP preview, disclaimer, and JSON-LD", async () => {
    const html = renderToStaticMarkup(await LegalGeneratorPage());
    expect(html).toContain("SoftwareApplication");
    expect(html).toContain("FAQPage");
    expect(html).toContain("Kebijakan Privasi");
    expect(html).toContain("UU PDP");
    expect(html).toContain("bukan pengganti nasihat hukum profesional");
    expect(html).toContain("tool-generator-privacy-policy");
  });
});
