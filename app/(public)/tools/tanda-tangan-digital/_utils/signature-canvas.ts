import { canvasToBlob } from "../../_utils/image-tools-shared";

export type SignaturePoint = {
  x: number;
  y: number;
};

export type SignatureStroke = {
  color: string;
  width: number;
  points: SignaturePoint[];
};

export type StrokeBounds = {
  minX: number;
  minY: number;
  width: number;
  height: number;
};

export const SIGNATURE_INK_COLORS = [
  { id: "black", label: "Hitam Pekat", hex: "#0F172A" },
  { id: "navy", label: "Navy Dokumen", hex: "#102651" },
  { id: "blue", label: "Biru Tinta", hex: "#1D4ED8" },
] as const;

export const SIGNATURE_STROKE_WIDTHS = [
  { id: "thin", label: "Tipis", width: 2.2 },
  { id: "medium", label: "Sedang", width: 3.4 },
  { id: "bold", label: "Tebal", width: 5 },
] as const;

export function computeStrokeBoundingBox(
  strokes: readonly SignatureStroke[],
  padding = 16
): StrokeBounds | null {
  let minX = Infinity;
  let minY = Infinity;
  let maxX = -Infinity;
  let maxY = -Infinity;
  let maxStroke = 0;

  for (const stroke of strokes) {
    maxStroke = Math.max(maxStroke, stroke.width);
    for (const pt of stroke.points) {
      if (pt.x < minX) minX = pt.x;
      if (pt.y < minY) minY = pt.y;
      if (pt.x > maxX) maxX = pt.x;
      if (pt.y > maxY) maxY = pt.y;
    }
  }

  if (!Number.isFinite(minX) || !Number.isFinite(minY)) {
    return null;
  }

  const safePad = Math.max(0, padding) + Math.ceil(maxStroke / 2);
  const left = Math.max(0, Math.floor(minX - safePad));
  const top = Math.max(0, Math.floor(minY - safePad));
  const width = Math.max(1, Math.ceil(maxX - minX + safePad * 2));
  const height = Math.max(1, Math.ceil(maxY - minY + safePad * 2));

  return { minX: left, minY: top, width, height };
}

export function drawSignatureStrokes(
  ctx: CanvasRenderingContext2D,
  strokes: readonly SignatureStroke[],
  offsetX = 0,
  offsetY = 0
): void {
  ctx.lineCap = "round";
  ctx.lineJoin = "round";

  for (const stroke of strokes) {
    if (stroke.points.length === 0) continue;
    ctx.strokeStyle = stroke.color;
    ctx.fillStyle = stroke.color;
    ctx.lineWidth = stroke.width;

    if (stroke.points.length === 1) {
      const pt = stroke.points[0];
      ctx.beginPath();
      ctx.arc(pt.x - offsetX, pt.y - offsetY, stroke.width / 2, 0, Math.PI * 2);
      ctx.fill();
      continue;
    }

    ctx.beginPath();
    ctx.moveTo(stroke.points[0].x - offsetX, stroke.points[0].y - offsetY);

    for (let i = 1; i < stroke.points.length - 1; i += 1) {
      const curr = stroke.points[i];
      const next = stroke.points[i + 1];
      const midX = (curr.x + next.x) / 2 - offsetX;
      const midY = (curr.y + next.y) / 2 - offsetY;
      ctx.quadraticCurveTo(curr.x - offsetX, curr.y - offsetY, midX, midY);
    }

    const last = stroke.points[stroke.points.length - 1];
    ctx.lineTo(last.x - offsetX, last.y - offsetY);
    ctx.stroke();
  }
}

export async function exportSignaturePngBlob(
  strokes: readonly SignatureStroke[],
  canvasWidth: number,
  canvasHeight: number,
  options: { autoCrop: boolean; solidWhite: boolean }
): Promise<Blob> {
  const scale = 2;
  const bounds = options.autoCrop
    ? computeStrokeBoundingBox(strokes, 20)
    : null;

  const targetW = bounds ? bounds.width : canvasWidth;
  const targetH = bounds ? bounds.height : canvasHeight;
  const offsetX = bounds ? bounds.minX : 0;
  const offsetY = bounds ? bounds.minY : 0;

  const exportCanvas = document.createElement("canvas");
  exportCanvas.width = Math.max(1, Math.round(targetW * scale));
  exportCanvas.height = Math.max(1, Math.round(targetH * scale));

  const ctx = exportCanvas.getContext("2d");
  if (!ctx) {
    throw new Error("Canvas 2D tidak didukung browser ini.");
  }

  ctx.scale(scale, scale);
  if (options.solidWhite) {
    ctx.fillStyle = "#FFFFFF";
    ctx.fillRect(0, 0, targetW, targetH);
  }
  drawSignatureStrokes(ctx, strokes, offsetX, offsetY);

  return canvasToBlob(exportCanvas, "image/png");
}
