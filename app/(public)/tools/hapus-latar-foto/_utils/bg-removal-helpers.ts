import {
  canvasToBlob,
  getOutputMimeType,
  loadImageElement,
} from "../../_utils/image-tools-shared";

export type BgModelVariant = "isnet_quint8" | "isnet_fp16";

export type BgColorPreset = {
  id: string;
  label: string;
  color: string | null;
};

export const BG_COLOR_PRESETS: readonly BgColorPreset[] = [
  { id: "transparent", label: "Transparan", color: null },
  { id: "white", label: "Putih Katalog", color: "#FFFFFF" },
  { id: "red", label: "Merah Pasfoto", color: "#DC2626" },
  { id: "blue", label: "Biru Pasfoto", color: "#2563EB" },
  { id: "soft", label: "Abu Lembut", color: "#F1F5F9" },
] as const;

export function formatRemovalProgress(
  key: string,
  current: number,
  total: number
): { label: string; percent: number } {
  const ratio =
    Number.isFinite(total) && total > 0
      ? Math.min(1, Math.max(0, current / total))
      : 0;
  const percent = Math.round(ratio * 100);
  const lower = key.toLowerCase();

  if (lower.includes("fetch") || lower.includes("download")) {
    return {
      label: "Mengunduh model AI lokal (hanya pertama kali)...",
      percent,
    };
  }
  if (lower.includes("compute") || lower.includes("infer")) {
    return {
      label: "Memisahkan subjek dari latar belakang...",
      percent: Math.max(percent, 15),
    };
  }
  return {
    label: "Memproses gambar di browser...",
    percent,
  };
}

export async function compositeCutoutBlob(
  cutoutUrl: string,
  bgColor: string | null,
  format: "png" | "jpeg" | "webp"
): Promise<Blob> {
  const img = await loadImageElement(cutoutUrl);
  const canvas = document.createElement("canvas");
  canvas.width = img.naturalWidth || img.width;
  canvas.height = img.naturalHeight || img.height;

  const ctx = canvas.getContext("2d");
  if (!ctx) {
    throw new Error("Canvas 2D tidak tersedia di browser ini.");
  }

  const effectiveBg = format === "jpeg" && !bgColor ? "#FFFFFF" : bgColor;
  if (effectiveBg) {
    ctx.fillStyle = effectiveBg;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
  }
  ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

  const mime = getOutputMimeType(format);
  const quality = format === "png" ? undefined : 0.92;
  return canvasToBlob(canvas, mime, quality);
}
