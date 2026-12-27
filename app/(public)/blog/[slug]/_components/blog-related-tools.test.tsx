import { describe, expect, it } from "bun:test";
import { renderToStaticMarkup } from "react-dom/server";
import { PUBLIC_ROUTES } from "@/lib/routes";
import { BlogRelatedTools } from "./blog-related-tools";

describe("BlogRelatedTools", () => {
  it("renders recommended free tools linking into /tools", () => {
    const html = renderToStaticMarkup(
      <BlogRelatedTools
        title="Panduan Optimasi OpenGraph dan Meta Tag Website"
        excerpt="Audit SEO dan struktur heading untuk website cepat."
        categorySlug="seo"
      />
    );

    expect(html).toContain("Tools Gratis Aldera");
    expect(html).toContain(PUBLIC_ROUTES.tools);
    expect(html).toContain(PUBLIC_ROUTES.toolDetail("cek-seo-website"));
    expect(html).toContain(PUBLIC_ROUTES.toolDetail("generator-meta-tag"));
  });
});
