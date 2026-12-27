import { describe, expect, it } from "bun:test";
import { BG_COLOR_PRESETS, formatRemovalProgress } from "./bg-removal-helpers";

describe("bg-removal-helpers", () => {
  it("formats download and inference progress stages accurately", () => {
    expect(formatRemovalProgress("fetch:model.onnx", 50, 100)).toEqual({
      label: "Mengunduh model AI lokal (hanya pertama kali)...",
      percent: 50,
    });

    expect(formatRemovalProgress("compute:inference", 0, 10)).toEqual({
      label: "Memisahkan subjek dari latar belakang...",
      percent: 15,
    });

    expect(formatRemovalProgress("other", 120, 100).percent).toBe(100);
  });

  it("exposes transparent, white catalog, and pasfoto color presets", () => {
    expect(BG_COLOR_PRESETS.some((p) => p.color === null)).toBe(true);
    expect(BG_COLOR_PRESETS.some((p) => p.color === "#FFFFFF")).toBe(true);
    expect(BG_COLOR_PRESETS.some((p) => p.color === "#DC2626")).toBe(true);
    expect(BG_COLOR_PRESETS.some((p) => p.color === "#2563EB")).toBe(true);
  });
});
