"use client";

import { useEffect, useMemo, useState } from "react";
import { toast } from "sonner";
import type { WaQrInput } from "@/lib/validations/free-tools";
import {
  WA_MESSAGE_TEMPLATES,
  buildWhatsAppLink,
  normalizeCustomUrl,
} from "../_utils/whatsapp-link";

const DEFAULT_WA_QR_INPUT: WaQrInput = {
  mode: "whatsapp",
  phone: "0812-3456-7890",
  message: WA_MESSAGE_TEMPLATES[0].message,
  customUrl: "https://aldera.tech",
  fgColor: "#102651",
  bgColor: "#FFFFFF",
  size: 512,
};

export function useWaQrGenerator() {
  const [input, setInput] = useState<WaQrInput>(DEFAULT_WA_QR_INPUT);
  const [qrPngDataUrl, setQrPngDataUrl] = useState<string | null>(null);
  const [qrSvgMarkup, setQrSvgMarkup] = useState<string | null>(null);
  const [qrError, setQrError] = useState<string | null>(null);

  const linkResult = useMemo(
    () =>
      input.mode === "whatsapp"
        ? buildWhatsAppLink(input.phone, input.message)
        : normalizeCustomUrl(input.customUrl),
    [input.mode, input.phone, input.message, input.customUrl]
  );

  const activeUrl = linkResult.ok ? linkResult.url : null;

  useEffect(() => {
    if (!activeUrl) return;

    let cancelled = false;
    const renderQr = async () => {
      try {
        const QRCode = await import("qrcode");
        const [pngUrl, svgText] = await Promise.all([
          QRCode.toDataURL(activeUrl, {
            width: input.size,
            margin: 2,
            errorCorrectionLevel: "M",
            color: {
              dark: input.fgColor,
              light: input.bgColor,
            },
          }),
          QRCode.toString(activeUrl, {
            type: "svg",
            margin: 2,
            errorCorrectionLevel: "M",
            color: {
              dark: input.fgColor,
              light: input.bgColor,
            },
          }),
        ]);
        if (!cancelled) {
          setQrPngDataUrl(pngUrl);
          setQrSvgMarkup(svgText);
          setQrError(null);
        }
      } catch (error) {
        console.error("QR generation failed:", error);
        if (!cancelled) {
          setQrPngDataUrl(null);
          setQrSvgMarkup(null);
          setQrError("Gagal membuat QR Code. Coba perpendek pesan atau URL.");
        }
      }
    };

    void renderQr();
    return () => {
      cancelled = true;
    };
  }, [activeUrl, input.fgColor, input.bgColor, input.size]);

  function updateField<K extends keyof WaQrInput>(
    field: K,
    value: WaQrInput[K]
  ) {
    setInput((prev) => ({ ...prev, [field]: value }));
  }

  function applyTemplate(message: string) {
    setInput((prev) => ({ ...prev, mode: "whatsapp", message }));
  }

  function reset() {
    setInput(DEFAULT_WA_QR_INPUT);
    toast.success("Formulir dikembalikan ke contoh awal.");
  }

  async function copyLink() {
    if (!activeUrl) {
      toast.error(linkResult.ok ? "Tautan belum siap." : linkResult.error);
      return;
    }
    try {
      await navigator.clipboard.writeText(activeUrl);
      toast.success("Tautan berhasil disalin.");
    } catch {
      toast.error("Gagal menyalin tautan di browser ini.");
    }
  }

  function downloadPng() {
    if (!activeUrl || !qrPngDataUrl) {
      toast.error("QR Code belum siap diunduh.");
      return;
    }
    const anchor = document.createElement("a");
    anchor.href = qrPngDataUrl;
    anchor.download =
      input.mode === "whatsapp"
        ? `qr-whatsapp-${linkResult.ok && linkResult.normalizedPhone ? linkResult.normalizedPhone : "bisnis"}.png`
        : "qr-code-bisnis.png";
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    toast.success("QR Code PNG berhasil diunduh.");
  }

  function downloadSvg() {
    if (!activeUrl || !qrSvgMarkup) {
      toast.error("QR Code SVG belum siap diunduh.");
      return;
    }
    const blob = new Blob([qrSvgMarkup], {
      type: "image/svg+xml;charset=utf-8",
    });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download =
      input.mode === "whatsapp"
        ? `qr-whatsapp-${linkResult.ok && linkResult.normalizedPhone ? linkResult.normalizedPhone : "bisnis"}.svg`
        : "qr-code-bisnis.svg";
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    URL.revokeObjectURL(url);
    toast.success("QR Code SVG siap cetak berhasil diunduh.");
  }

  return {
    input,
    linkResult,
    qrPngDataUrl: activeUrl ? qrPngDataUrl : null,
    qrSvgMarkup: activeUrl ? qrSvgMarkup : null,
    qrError: activeUrl ? qrError : null,
    updateField,
    applyTemplate,
    reset,
    copyLink,
    downloadPng,
    downloadSvg,
  };
}
