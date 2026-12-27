import { describe, expect, it } from "bun:test";
import { PUBLIC_ROUTES } from "@/lib/routes";
import { resolveToolSource } from "./tool-attribution";
import { getFreeTools } from "./tools-registry";

describe("resolveToolSource", () => {
  it("resolves directory, calculator savings, and every active tool slug", () => {
    const dir = resolveToolSource("tools-directory");
    expect(dir?.toolHref).toBe(PUBLIC_ROUTES.tools);

    const savings = resolveToolSource("tool-kalkulator-savings");
    expect(savings?.toolHref).toBe(
      PUBLIC_ROUTES.toolDetail("kalkulator-biaya-jualan")
    );

    for (const tool of getFreeTools()) {
      const resolved = resolveToolSource(`tool-${tool.slug}`);
      expect(resolved).not.toBeNull();
      expect(resolved?.label).toBe(tool.shortTitle);
      expect(resolved?.toolHref).toBe(PUBLIC_ROUTES.toolDetail(tool.slug));
      expect(resolved?.contactSubject).toContain(tool.shortTitle);
    }
  });

  it("ignores unknown, empty, or untrusted source values safely", () => {
    expect(resolveToolSource(null)).toBeNull();
    expect(resolveToolSource(undefined)).toBeNull();
    expect(resolveToolSource("")).toBeNull();
    expect(resolveToolSource("tool-nonexistent")).toBeNull();
    expect(resolveToolSource("<script>alert(1)</script>")).toBeNull();
    expect(resolveToolSource("a".repeat(120))).toBeNull();
  });
});
