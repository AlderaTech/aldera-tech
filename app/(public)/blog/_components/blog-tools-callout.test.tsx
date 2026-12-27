import { describe, expect, it } from "bun:test";
import { renderToStaticMarkup } from "react-dom/server";
import { PUBLIC_ROUTES } from "@/lib/routes";
import { BlogToolsCallout } from "./blog-tools-callout";

describe("BlogToolsCallout", () => {
  it("renders popular tool links and a link to all 11 free tools", () => {
    const html = renderToStaticMarkup(<BlogToolsCallout />);
    expect(html).toContain("Tools Gratis Aldera Tech");
    expect(html).toContain("Hapus Latar Foto");
    expect(html).toContain("Kalkulator Biaya Jualan");
    expect(html).toContain(`href="${PUBLIC_ROUTES.tools}"`);
    expect(html).toContain("Lihat Semua 11 Tools");
  });
});
