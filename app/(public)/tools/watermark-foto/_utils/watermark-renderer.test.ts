import { describe, expect, it } from "bun:test";
import { computeWatermarkAnchor } from "./watermark-renderer";

describe("computeWatermarkAnchor", () => {
  it("calculates anchor centers for all non-tile positions", () => {
    expect(computeWatermarkAnchor("center", 1000, 800, 200, 100, 40)).toEqual({
      cx: 500,
      cy: 400,
    });
    expect(computeWatermarkAnchor("top-left", 1000, 800, 200, 100, 40)).toEqual(
      {
        cx: 140,
        cy: 90,
      }
    );
    expect(
      computeWatermarkAnchor("bottom-right", 1000, 800, 200, 100, 40)
    ).toEqual({
      cx: 860,
      cy: 710,
    });
    expect(
      computeWatermarkAnchor("top-right", 1000, 800, 200, 100, 40)
    ).toEqual({
      cx: 860,
      cy: 90,
    });
    expect(
      computeWatermarkAnchor("bottom-left", 1000, 800, 200, 100, 40)
    ).toEqual({
      cx: 140,
      cy: 710,
    });
  });
});
