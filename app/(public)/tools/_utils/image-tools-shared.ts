import type { ImageCompressOptions } from "@/lib/validations/free-tools";

export const ALLOWED_IMAGE_MIMES = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
]);

export const MAX_IMAGE_FILE_BYTES = 15 * 1024 * 1024;
export const MAX_BG_REMOVE_BYTES = 10 * 1024 * 1024;
export const MAX_BATCH_IMAGES = 20;

export function formatFileSize(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes <= 0) return "0 B";
  if (bytes < 1024) return `${Math.round(bytes)} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export function calculateSavingsPercent(
  originalBytes: number,
  compressedBytes: number
): number {
  if (!Number.isFinite(originalBytes) || originalBytes <= 0) return 0;
  return Math.round(((originalBytes - compressedBytes) / originalBytes) * 100);
}

export function computeTargetDimensions(
  width: number,
  height: number,
  maxWidth: number
): { width: number; height: number } {
  if (width <= 0 || height <= 0) return { width: 1, height: 1 };
  if (!maxWidth || maxWidth <= 0 || width <= maxWidth) {
    return { width: Math.round(width), height: Math.round(height) };
  }
  const scale = maxWidth / width;
  return {
    width: Math.round(maxWidth),
    height: Math.max(1, Math.round(height * scale)),
  };
}

export function getOutputMimeType(
  format: ImageCompressOptions["format"]
): string {
  switch (format) {
    case "webp":
      return "image/webp";
    case "jpeg":
      return "image/jpeg";
    case "png":
      return "image/png";
  }
}

export function getOutputExtension(
  format: ImageCompressOptions["format"]
): string {
  return format === "jpeg" ? "jpg" : format;
}

export function buildProcessedFilename(
  originalName: string,
  suffix: string,
  extension: string
): string {
  const withoutExt = originalName.replace(/\.[^.]+$/, "");
  const cleanBase = withoutExt
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9-_]+/g, "-")
    .replace(/^-+|-+$/g, "");
  const cleanExt = extension.replace(/^\./, "").toLowerCase() || "png";
  return `${cleanBase || "gambar"}-${suffix}.${cleanExt}`;
}

export function validateImageFile(
  file: { name: string; type: string; size: number },
  maxBytes = MAX_IMAGE_FILE_BYTES
): { ok: true } | { ok: false; error: string } {
  if (!ALLOWED_IMAGE_MIMES.has(file.type)) {
    return {
      ok: false,
      error: `${file.name}: format harus JPG, PNG, atau WebP.`,
    };
  }
  if (file.size <= 0 || file.size > maxBytes) {
    return {
      ok: false,
      error: `${file.name}: ukuran file maksimal ${formatFileSize(maxBytes)}.`,
    };
  }
  return { ok: true };
}

export function loadImageElement(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error("Gagal memuat gambar di browser."));
    img.src = src;
  });
}

export function canvasToBlob(
  canvas: HTMLCanvasElement,
  mimeType: string,
  quality?: number
): Promise<Blob> {
  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (blob) => {
        if (!blob) {
          reject(new Error("Browser gagal menghasilkan berkas gambar."));
          return;
        }
        resolve(blob);
      },
      mimeType,
      quality
    );
  });
}

export function triggerBlobDownload(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = filename;
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  URL.revokeObjectURL(url);
}
