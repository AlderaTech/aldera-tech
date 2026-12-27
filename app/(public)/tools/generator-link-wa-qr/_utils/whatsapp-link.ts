export type WaMessageTemplate = {
  id: string;
  label: string;
  message: string;
};

export const WA_MESSAGE_TEMPLATES: readonly WaMessageTemplate[] = [
  {
    id: "order",
    label: "Order Produk",
    message:
      "Halo, saya ingin memesan produk:\n- Nama Produk:\n- Jumlah:\n- Alamat Pengiriman:",
  },
  {
    id: "pricelist",
    label: "Tanya Harga",
    message:
      "Halo, boleh minta daftar harga dan katalog produk terbaru yang tersedia?",
  },
  {
    id: "booking",
    label: "Booking Jasa",
    message:
      "Halo, saya ingin menjadwalkan konsultasi / booking layanan. Kapan jadwal yang tersedia?",
  },
  {
    id: "support",
    label: "Bantuan Pelanggan",
    message:
      "Halo tim support, saya butuh bantuan terkait pesanan saya dengan nomor:",
  },
] as const;

export const QR_COLOR_PRESETS = [
  { id: "navy", label: "Navy", fg: "#102651", bg: "#FFFFFF" },
  { id: "black", label: "Hitam", fg: "#0F172A", bg: "#FFFFFF" },
  { id: "blue", label: "Biru", fg: "#245FE5", bg: "#FFFFFF" },
  { id: "green", label: "Hijau WA", fg: "#15803D", bg: "#FFFFFF" },
] as const;

export const QR_SIZE_OPTIONS = [
  { value: 320, label: "320 px (Web)" },
  { value: 512, label: "512 px (Sosmed)" },
  { value: 1024, label: "1024 px (Cetak)" },
] as const;

export function normalizeIndonesianPhone(raw: string): string | null {
  const cleaned = raw.trim().replace(/[\s\-().+]/g, "");
  if (!cleaned || !/^\d+$/.test(cleaned)) {
    return null;
  }

  let normalized = cleaned;
  if (normalized.startsWith("0")) {
    normalized = `62${normalized.slice(1)}`;
  } else if (normalized.startsWith("8") && normalized.length <= 13) {
    normalized = `62${normalized}`;
  }

  if (normalized.length < 9 || normalized.length > 15) {
    return null;
  }

  return normalized;
}

export type TargetLinkResult =
  | { ok: true; url: string; normalizedPhone?: string }
  | { ok: false; error: string };

export function buildWhatsAppLink(
  rawPhone: string,
  message?: string
): TargetLinkResult {
  const normalizedPhone = normalizeIndonesianPhone(rawPhone);
  if (!normalizedPhone) {
    return {
      ok: false,
      error:
        "Masukkan nomor WhatsApp yang valid (contoh: 0812-3456-7890 atau 6281234567890).",
    };
  }

  const trimmedMessage = message?.trim() ?? "";
  const url = trimmedMessage
    ? `https://wa.me/${normalizedPhone}?text=${encodeURIComponent(trimmedMessage)}`
    : `https://wa.me/${normalizedPhone}`;

  return { ok: true, url, normalizedPhone };
}

export function normalizeCustomUrl(rawUrl: string): TargetLinkResult {
  const trimmed = rawUrl.trim();
  if (!trimmed) {
    return {
      ok: false,
      error: "Masukkan tautan website atau katalog yang ingin dibuat QR Code.",
    };
  }

  if (/^(javascript|data|vbscript|file):/i.test(trimmed)) {
    return {
      ok: false,
      error: "Gunakan tautan HTTP atau HTTPS yang valid.",
    };
  }

  const withProtocol = /^https?:\/\//i.test(trimmed)
    ? trimmed
    : `https://${trimmed}`;

  try {
    const parsed = new URL(withProtocol);
    if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
      return {
        ok: false,
        error: "Hanya tautan HTTP atau HTTPS yang didukung.",
      };
    }
    if (!parsed.hostname.includes(".")) {
      return {
        ok: false,
        error: "Masukkan domain yang lengkap (contoh: https://bisnisanda.id).",
      };
    }
    return { ok: true, url: parsed.toString() };
  } catch {
    return {
      ok: false,
      error: "Format URL tidak valid. Contoh: https://bisnisanda.id/katalog",
    };
  }
}
