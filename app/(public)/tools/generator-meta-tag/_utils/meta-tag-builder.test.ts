import { describe, expect, it } from "bun:test";
import {
  DEFAULT_META_TAG_INPUT,
  buildHtmlMetaTags,
  buildNextJsMetadataCode,
  getLengthHint,
} from "./meta-tag-builder";

describe("meta-tag-builder", () => {
  it("builds HTML meta tags with safe HTML escaping", () => {
    const html = buildHtmlMetaTags({
      ...DEFAULT_META_TAG_INPUT,
      title: `Toko "Keren" & <Cepat>`,
    });
    expect(html).toContain(
      "<title>Toko &quot;Keren&quot; &amp; &lt;Cepat&gt;</title>"
    );
    expect(html).toContain('property="og:image"');
    expect(html).toContain('name="twitter:card"');
    expect(html).toContain('rel="canonical"');
  });

  it("builds valid Next.js Metadata export snippet", () => {
    const code = buildNextJsMetadataCode({
      ...DEFAULT_META_TAG_INPUT,
      robots: "noindex, nofollow",
    });
    expect(code).toContain('import type { Metadata } from "next";');
    expect(code).toContain('"index": false');
    expect(code).toContain('"follow": false');
    expect(code).toContain('"openGraph":');
  });

  it("evaluates length hints accurately", () => {
    expect(getLengthHint(0, 30, 60).status).toBe("short");
    expect(getLengthHint(20, 30, 60).status).toBe("short");
    expect(getLengthHint(45, 30, 60).status).toBe("good");
    expect(getLengthHint(80, 30, 60).status).toBe("long");
  });
});
