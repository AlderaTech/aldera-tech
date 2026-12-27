import { describe, expect, it } from "bun:test";
import { renderToStaticMarkup } from "react-dom/server";
import { PUBLIC_ROUTES } from "@/lib/routes";
import { ToolRelatedBlog } from "./tool-related-blog";

describe("ToolRelatedBlog", () => {
  it("renders nothing when there are no published blog posts and a non-blocking notice on load failure", () => {
    expect(renderToStaticMarkup(<ToolRelatedBlog posts={[]} />)).toBe("");
    const errHtml = renderToStaticMarkup(<ToolRelatedBlog posts={null} />);
    expect(errHtml).toContain("sedang tidak dapat dimuat");
    expect(errHtml).toContain(PUBLIC_ROUTES.blog);
  });

  it("renders real published blog post cards linking to blog detail pages", () => {
    const html = renderToStaticMarkup(
      <ToolRelatedBlog
        posts={[
          {
            id: "p-1",
            slug: "panduan-seo-umkm",
            title: "Panduan SEO untuk Website UMKM",
            excerpt: "Langkah praktis memperbaiki meta tag.",
            publishedAt: new Date("2026-12-01"),
            categoryName: "SEO",
          },
        ]}
      />
    );

    expect(html).toContain("Bacaan Terkait dari Blog");
    expect(html).toContain("Panduan SEO untuk Website UMKM");
    expect(html).toContain(PUBLIC_ROUTES.blogDetail("panduan-seo-umkm"));
  });
});
