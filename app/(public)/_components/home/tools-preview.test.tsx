import { describe, expect, it } from "bun:test";
import { renderToStaticMarkup } from "react-dom/server";
import { PUBLIC_ROUTES } from "@/lib/routes";
import { ToolsPreview } from "./tools-preview";

describe("ToolsPreview", () => {
  it("renders featured free tools across categories and links to the directory", () => {
    const html = renderToStaticMarkup(<ToolsPreview />);
    expect(html).toContain("Alat Praktis Bisnis");
    expect(html).toContain("Hapus Latar Foto");
    expect(html).toContain("Kalkulator Biaya Jualan");
    expect(html).toContain("Cek SEO Website");
    expect(html).toContain(`href="${PUBLIC_ROUTES.tools}"`);
    expect(html).toContain("Jelajahi Semua 11 Tools Gratis");
  });
});
