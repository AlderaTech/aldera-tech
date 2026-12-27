import { describe, expect, it } from "bun:test";
import { renderToStaticMarkup } from "react-dom/server";
import { verifyPageContract } from "@/app/_test-utils/page-contract";
import { PUBLIC_ROUTES } from "@/lib/routes";
import MetaTagGeneratorPage from "./page";

describe("/tools/generator-meta-tag page", () => {
  it(
    "renders the route contract with canonical metadata",
    () =>
      verifyPageContract(
        "./app/(public)/tools/generator-meta-tag/page.tsx",
        PUBLIC_ROUTES.toolDetail("generator-meta-tag"),
        {}
      ),
    20000
  );

  it("renders form fields, Google/OG previews, code tabs, and JSON-LD", async () => {
    const html = renderToStaticMarkup(await MetaTagGeneratorPage());
    expect(html).toContain("SoftwareApplication");
    expect(html).toContain("FAQPage");
    expect(html).toContain("Pratinjau Hasil Pencarian Google");
    expect(html).toContain("Next.js Metadata");
    expect(html).toContain("tool-generator-meta-tag");
  });
});
