import { describe, expect, it } from "bun:test";
import { renderToStaticMarkup } from "react-dom/server";
import { resolveToolSource } from "@/app/(public)/tools/_data/tool-attribution";
import { ToolSourceBanner } from "./tool-source-banner";

describe("ToolSourceBanner", () => {
  it("renders contextual attribution text and back-link to the originating tool", () => {
    const source = resolveToolSource("tool-cek-seo-website");
    expect(source).not.toBeNull();
    if (!source) return;

    const html = renderToStaticMarkup(<ToolSourceBanner source={source} />);
    expect(html).toContain("Cek SEO Website");
    expect(html).toContain("/tools/cek-seo-website");
    expect(html).toContain("Kembali ke Tool");
  });
});
