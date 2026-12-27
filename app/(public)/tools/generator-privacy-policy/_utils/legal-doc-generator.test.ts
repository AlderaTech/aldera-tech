import { describe, expect, it } from "bun:test";
import {
  createDefaultLegalInput,
  escapeHtml,
  generateLegalDocument,
} from "./legal-doc-generator";

describe("legal-doc-generator", () => {
  it("generates both Privacy Policy and Terms of Service in Markdown and HTML", () => {
    const res = generateLegalDocument(createDefaultLegalInput("2026-12-27"));
    expect(res.ok).toBe(true);
    if (!res.ok) return;

    expect(res.markdown).toContain("Kebijakan Privasi");
    expect(res.markdown).toContain("UU PDP");
    expect(res.markdown).toContain("Syarat & Ketentuan");
    expect(res.html).toContain("<section>");
    expect(res.html).toContain("<h2>");
  });

  it("supports privacy-only and terms-only document kinds", () => {
    const privacy = generateLegalDocument({
      ...createDefaultLegalInput("2026-12-27"),
      docKind: "privacy",
    });
    expect(privacy.ok).toBe(true);
    if (privacy.ok) {
      expect(privacy.markdown).toContain("Kebijakan Privasi");
      expect(privacy.markdown).not.toContain("Syarat & Ketentuan —");
    }

    const terms = generateLegalDocument({
      ...createDefaultLegalInput("2026-12-27"),
      docKind: "terms",
    });
    expect(terms.ok).toBe(true);
    if (terms.ok) {
      expect(terms.markdown).toContain("Syarat & Ketentuan");
      expect(terms.markdown).not.toContain("Kebijakan Privasi —");
    }
  });

  it("escapes HTML special characters in generated HTML output", () => {
    expect(escapeHtml(`<script>alert("x")</script>`)).toBe(
      "&lt;script&gt;alert(&quot;x&quot;)&lt;/script&gt;"
    );

    const res = generateLegalDocument({
      ...createDefaultLegalInput("2026-12-27"),
      businessName: "PT <Aman> & Jaya",
    });
    expect(res.ok).toBe(true);
    if (res.ok) {
      expect(res.html).toContain("PT &lt;Aman&gt; &amp; Jaya");
      expect(res.html).not.toContain("<Aman>");
    }
  });

  it("returns validation error when required business name is empty", () => {
    const res = generateLegalDocument({
      ...createDefaultLegalInput("2026-12-27"),
      businessName: "   ",
    });
    expect(res.ok).toBe(false);
  });
});
