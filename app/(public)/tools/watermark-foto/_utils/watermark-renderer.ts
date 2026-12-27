import type { ImageWatermarkOptions } from "@/lib/validations/free-tools";
import {
  buildProcessedFilename,
  canvasToBlob,
  getOutputExtension,
  getOutputMimeType,
  loadImageElement,
} from "../../_utils/image-tools-shared";

export const DEFAULT_WATERMARK_OPTIONS: ImageWatermarkOptions = {
  mode: "text",
  text: "@tokoanda.id",
  color: "#FFFFFF",
  opacity: 0.45,
  fontSizePercent: 5,
  logoScalePercent: 20,
  position: "tile",
  rotation: -24,
  outputFormat: "webp",
};

export const WATERMARK_POSITIONS = [
  { value: "tile", label: "Pola Diagonal" },
  { value: "bottom-right", label: "Kanan Bawah" },
  { value: "bottom-left", label: "Kiri Bawah" },
  { value: "center", label: "Tengah" },
  { value: "top-right", label: "Kanan Atas" },
  { value: "top-left", label: "Kiri Atas" },
] as const;

export const WATERMARK_COLOR_PRESETS = [
  { label: "Putih", value: "#FFFFFF" },
  { label: "Hitam", value: "#0F172A" },
  { label: "Navy", value: "#102651" },
  { label: "Biru", value: "#245FE5" },
] as const;

export function computeWatermarkAnchor(
  position: Exclude<ImageWatermarkOptions["position"], "tile">,
  canvasW: number,
  canvasH: number,
  itemW: number,
  itemH: number,
  margin: number
): { cx: number; cy: number } {
  switch (position) {
    case "top-left":
      return { cx: margin + itemW / 2, cy: margin + itemH / 2 };
    case "top-right":
      return { cx: canvasW - margin - itemW / 2, cy: margin + itemH / 2 };
    case "bottom-left":
      return { cx: margin + itemW / 2, cy: canvasH - margin - itemH / 2 };
    case "bottom-right":
      return {
        cx: canvasW - margin - itemW / 2,
        cy: canvasH - margin - itemH / 2,
      };
    case "center":
      return { cx: canvasW / 2, cy: canvasH / 2 };
  }
}

export function drawWatermarkOnCanvas(
  canvas: HTMLCanvasElement,
  sourceImg: HTMLImageElement,
  options: ImageWatermarkOptions,
  logoImg: HTMLImageElement | null
): void {
  const width = sourceImg.naturalWidth || sourceImg.width;
  const height = sourceImg.naturalHeight || sourceImg.height;
  canvas.width = width;
  canvas.height = height;

  const ctx = canvas.getContext("2d");
  if (!ctx) {
    throw new Error("Canvas 2D tidak didukung browser ini.");
  }

  if (options.outputFormat === "jpeg") {
    ctx.fillStyle = "#FFFFFF";
    ctx.fillRect(0, 0, width, height);
  }
  ctx.drawImage(sourceImg, 0, 0, width, height);

  const minSide = Math.min(width, height);
  const margin = Math.max(16, Math.round(minSide * 0.04));
  const radians = (options.rotation * Math.PI) / 180;

  ctx.save();
  ctx.globalAlpha = Math.min(1, Math.max(0.1, options.opacity));

  if (options.mode === "logo" && logoImg) {
    const targetLogoW = Math.max(
      24,
      Math.round((width * options.logoScalePercent) / 100)
    );
    const ratio =
      (logoImg.naturalHeight || logoImg.height) /
      Math.max(1, logoImg.naturalWidth || logoImg.width);
    const targetLogoH = Math.max(16, Math.round(targetLogoW * ratio));

    if (options.position === "tile") {
      const stepX = Math.max(targetLogoW * 1.9, 120);
      const stepY = Math.max(targetLogoH * 2.4, 120);
      for (let y = -height * 0.25; y < height * 1.25; y += stepY) {
        for (let x = -width * 0.25; x < width * 1.25; x += stepX) {
          ctx.save();
          ctx.translate(x, y);
          ctx.rotate(radians);
          ctx.drawImage(
            logoImg,
            -targetLogoW / 2,
            -targetLogoH / 2,
            targetLogoW,
            targetLogoH
          );
          ctx.restore();
        }
      }
    } else {
      const { cx, cy } = computeWatermarkAnchor(
        options.position,
        width,
        height,
        targetLogoW,
        targetLogoH,
        margin
      );
      ctx.translate(cx, cy);
      ctx.rotate(radians);
      ctx.drawImage(
        logoImg,
        -targetLogoW / 2,
        -targetLogoH / 2,
        targetLogoW,
        targetLogoH
      );
    }
  } else {
    const label = options.text.trim();
    if (!label) {
      ctx.restore();
      return;
    }
    const fontSize = Math.max(
      14,
      Math.round((minSide * options.fontSizePercent) / 100)
    );
    ctx.font = `700 ${fontSize}px "Plus Jakarta Sans", system-ui, sans-serif`;
    ctx.fillStyle = options.color;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.shadowColor = "rgba(0, 0, 0, 0.35)";
    ctx.shadowBlur = Math.max(2, Math.round(fontSize * 0.14));

    const metrics = ctx.measureText(label);
    const textW = Math.max(metrics.width, fontSize * 2);
    const textH = fontSize * 1.2;

    if (options.position === "tile") {
      const stepX = Math.max(textW * 1.55, 140);
      const stepY = Math.max(textH * 3.8, 120);
      for (let y = -height * 0.25; y < height * 1.25; y += stepY) {
        for (let x = -width * 0.25; x < width * 1.25; x += stepX) {
          ctx.save();
          ctx.translate(x, y);
          ctx.rotate(radians);
          ctx.fillText(label, 0, 0);
          ctx.restore();
        }
      }
    } else {
      const { cx, cy } = computeWatermarkAnchor(
        options.position,
        width,
        height,
        textW,
        textH,
        margin
      );
      ctx.translate(cx, cy);
      ctx.rotate(radians);
      ctx.fillText(label, 0, 0);
    }
  }

  ctx.restore();
}

export async function renderWatermarkedBlob(
  file: File,
  options: ImageWatermarkOptions,
  logoDataUrl: string | null
): Promise<{ blob: Blob; outputName: string }> {
  const sourceUrl = URL.createObjectURL(file);
  try {
    const [sourceImg, logoImg] = await Promise.all([
      loadImageElement(sourceUrl),
      logoDataUrl ? loadImageElement(logoDataUrl) : Promise.resolve(null),
    ]);

    const canvas = document.createElement("canvas");
    drawWatermarkOnCanvas(canvas, sourceImg, options, logoImg);

    const mime = getOutputMimeType(options.outputFormat);
    const quality = options.outputFormat === "png" ? undefined : 0.9;
    const blob = await canvasToBlob(canvas, mime, quality);
    const ext = getOutputExtension(options.outputFormat);

    return {
      blob,
      outputName: buildProcessedFilename(file.name, "watermark", ext),
    };
  } finally {
    URL.revokeObjectURL(sourceUrl);
  }
}
