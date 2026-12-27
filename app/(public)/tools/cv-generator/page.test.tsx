import { describe, expect, it } from "bun:test";
import { renderToStaticMarkup } from "react-dom/server";
import { verifyPageContract } from "@/app/_test-utils/page-contract";
import { PUBLIC_ROUTES } from "@/lib/routes";
import CvGeneratorPage from "./page";

describe("/tools/cv-generator page", () => {
  it(
    "renders the route contract with canonical metadata",
    () =>
      verifyPageContract(
        "./app/(public)/tools/cv-generator/page.tsx",
        PUBLIC_ROUTES.toolDetail("cv-generator"),
        {}
      ),
    20000
  );

  it("renders CV form, template switcher, preview, PDF download, and JSON-LD", async () => {
    const html = renderToStaticMarkup(await CvGeneratorPage());
    expect(html).toContain("SoftwareApplication");
    expect(html).toContain("FAQPage");
    expect(html).toContain("Klasik ATS");
    expect(html).toContain("Unduh CV PDF");
    expect(html).toContain("Pratinjau CV ATS");
    expect(html).toContain("tool-cv-generator");
  });
});
