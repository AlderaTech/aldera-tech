import type { ImageCompressOptions } from "@/lib/validations/free-tools";
import {
  buildProcessedFilename,
  canvasToBlob,
  computeTargetDimensions,
  getOutputExtension,
  getOutputMimeType,
  loadImageElement,
} from "../../_utils/image-tools-shared";

export const DEFAULT_COMPRESS_OPTIONS: ImageCompressOptions = {
  format: "webp",
  quality: 82,
  maxWidth: 1600,
};

export const COMPRESS_FORMAT_OPTIONS = [
  { value: "webp", label: "WebP (Terbaik untuk Web)" },
  { value: "jpeg", label: "JPG (Kompatibel Luas)" },
  { value: "png", label: "PNG (Lossless)" },
] as const;

export const MAX_WIDTH_PRESETS = [
  { value: 0, label: "Ukuran Asli" },
  { value: 1080, label: "1080 px" },
  { value: 1600, label: "1600 px" },
  { value: 2048, label: "2048 px" },
] as const;

export type CompressedImageOutput = {
  blob: Blob;
  width: number;
  height: number;
  outputName: string;
};

export async function compressImageFile(
  file: File,
  options: ImageCompressOptions
): Promise<CompressedImageOutput> {
  const sourceUrl = URL.createObjectURL(file);
  try {
    const img = await loadImageElement(sourceUrl);
    const { width, height } = computeTargetDimensions(
      img.naturalWidth || img.width,
      img.naturalHeight || img.height,
      options.maxWidth
    );

    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext("2d");
    if (!ctx) {
      throw new Error("Canvas 2D tidak didukung browser ini.");
    }

    if (options.format === "jpeg") {
      ctx.fillStyle = "#FFFFFF";
      ctx.fillRect(0, 0, width, height);
    }

    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";
    ctx.drawImage(img, 0, 0, width, height);

    const mime = getOutputMimeType(options.format);
    const quality =
      options.format === "png"
        ? undefined
        : Math.min(1, Math.max(0.1, options.quality / 100));
    const blob = await canvasToBlob(canvas, mime, quality);
    const ext = getOutputExtension(options.format);

    return {
      blob,
      width,
      height,
      outputName: buildProcessedFilename(file.name, "optimized", ext),
    };
  } finally {
    URL.revokeObjectURL(sourceUrl);
  }
}
