import { describe, expect, it } from "bun:test";
import { computeStrokeBoundingBox } from "./signature-canvas";

describe("computeStrokeBoundingBox", () => {
  it("returns null when there are no strokes", () => {
    expect(computeStrokeBoundingBox([])).toBeNull();
    expect(
      computeStrokeBoundingBox([{ color: "#000", width: 2, points: [] }])
    ).toBeNull();
  });

  it("computes bounding box with padding and clamps origin at zero", () => {
    const bounds = computeStrokeBoundingBox(
      [
        {
          color: "#0F172A",
          width: 4,
          points: [
            { x: 100, y: 80 },
            { x: 250, y: 140 },
          ],
        },
        {
          color: "#0F172A",
          width: 4,
          points: [{ x: 120, y: 160 }],
        },
      ],
      10
    );

    // safePad = 10 + ceil(4/2) = 12
    expect(bounds).toEqual({
      minX: 88,
      minY: 68,
      width: 174,
      height: 104,
    });
  });

  it("clamps negative coordinates to zero cleanly", () => {
    const bounds = computeStrokeBoundingBox(
      [{ color: "#000", width: 4, points: [{ x: 4, y: 5 }] }],
      20
    );
    expect(bounds?.minX).toBe(0);
    expect(bounds?.minY).toBe(0);
    expect(bounds?.width).toBeGreaterThan(0);
  });
});
