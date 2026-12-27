import { describe, expect, it } from "bun:test";
import {
  MAX_BG_REMOVE_BYTES,
  buildProcessedFilename,
  calculateSavingsPercent,
  computeTargetDimensions,
  formatFileSize,
  validateImageFile,
} from "./image-tools-shared";

describe("image-tools-shared", () => {
  it("formats byte sizes cleanly", () => {
    expect(formatFileSize(0)).toBe("0 B");
    expect(formatFileSize(512)).toBe("512 B");
    expect(formatFileSize(2048)).toBe("2.0 KB");
    expect(formatFileSize(2.5 * 1024 * 1024)).toBe("2.50 MB");
  });

  it("computes savings percentage and target resize dimensions preserving aspect ratio", () => {
    expect(calculateSavingsPercent(1000, 400)).toBe(60);
    expect(calculateSavingsPercent(0, 100)).toBe(0);

    expect(computeTargetDimensions(2400, 1200, 1200)).toEqual({
      width: 1200,
      height: 600,
    });
    expect(computeTargetDimensions(800, 600, 1600)).toEqual({
      width: 800,
      height: 600,
    });
    expect(computeTargetDimensions(1920, 1080, 0)).toEqual({
      width: 1920,
      height: 1080,
    });
  });

  it("builds sanitized processed filenames", () => {
    expect(
      buildProcessedFilename("Foto Produk #1.JPG", "optimized", "webp")
    ).toBe("foto-produk-1-optimized.webp");
    expect(buildProcessedFilename("   .png", "watermark", "jpg")).toBe(
      "gambar-watermark.jpg"
    );
  });

  it("validates allowed image MIME types and size limits", () => {
    expect(
      validateImageFile({
        name: "produk.png",
        type: "image/png",
        size: 500_000,
      })
    ).toEqual({ ok: true });

    expect(
      validateImageFile({
        name: "dokumen.pdf",
        type: "application/pdf",
        size: 100_000,
      }).ok
    ).toBe(false);

    expect(
      validateImageFile(
        {
          name: "besar.jpg",
          type: "image/jpeg",
          size: MAX_BG_REMOVE_BYTES + 1,
        },
        MAX_BG_REMOVE_BYTES
      ).ok
    ).toBe(false);
  });
});
