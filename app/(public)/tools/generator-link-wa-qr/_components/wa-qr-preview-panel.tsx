"use client";

import { Copy, Download, ExternalLink, FileCode2, QrCode } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { WaQrInput } from "@/lib/validations/free-tools";
import type { TargetLinkResult } from "../_utils/whatsapp-link";

type WaQrPreviewPanelProps = {
  input: WaQrInput;
  linkResult: TargetLinkResult;
  qrPngDataUrl: string | null;
  qrError: string | null;
  onCopyLink: () => void;
  onDownloadPng: () => void;
  onDownloadSvg: () => void;
};

export function WaQrPreviewPanel({
  input,
  linkResult,
  qrPngDataUrl,
  qrError,
  onCopyLink,
  onDownloadPng,
  onDownloadSvg,
}: WaQrPreviewPanelProps) {
  const activeUrl = linkResult.ok ? linkResult.url : null;

  return (
    <div className="space-y-5 rounded-2xl border border-[#DCE5F2] bg-white p-6 shadow-sm">
      <div className="flex flex-col items-center rounded-2xl border border-[#DCE5F2] bg-[#F5F8FD] p-6 text-center">
        {qrPngDataUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={qrPngDataUrl}
            alt="Pratinjau QR Code"
            className="size-56 rounded-xl border border-[#DCE5F2] bg-white p-3 shadow-xs"
          />
        ) : (
          <div className="flex size-56 flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-[#DCE5F2] bg-white p-4 text-[#465872]">
            <QrCode className="size-10 opacity-40" aria-hidden="true" />
            <p className="text-xs">
              {qrError ?? "Isi nomor atau URL yang valid untuk melihat QR Code"}
            </p>
          </div>
        )}

        <div className="mt-5 flex w-full flex-wrap justify-center gap-2.5">
          <Button
            type="button"
            disabled={!qrPngDataUrl}
            onClick={onDownloadPng}
            className="h-10 cursor-pointer rounded-full bg-[#245FE5] px-5 text-xs font-bold text-white hover:bg-[#174DC7]"
          >
            <Download className="size-3.5" aria-hidden="true" />
            Unduh PNG ({input.size}px)
          </Button>
          <Button
            type="button"
            variant="outline"
            disabled={!qrPngDataUrl}
            onClick={onDownloadSvg}
            className="h-10 cursor-pointer rounded-full border-[#DCE5F2] bg-white px-5 text-xs font-bold text-[#102651] hover:border-[#245FE5] hover:text-[#245FE5]"
          >
            <FileCode2 className="size-3.5" aria-hidden="true" />
            Unduh SVG (Cetak)
          </Button>
        </div>
      </div>

      <div className="space-y-2.5">
        <p className="text-xs font-bold tracking-wide text-[#465872] uppercase">
          Tautan Siap Pakai
        </p>
        <div className="rounded-xl border border-[#DCE5F2] bg-[#F5F8FD] p-3 font-mono text-xs break-all text-[#102651]">
          {activeUrl ?? "Menunggu input yang valid..."}
        </div>
        <div className="flex flex-wrap gap-2">
          <Button
            type="button"
            variant="outline"
            size="sm"
            disabled={!activeUrl}
            onClick={onCopyLink}
            className="h-10 flex-1 cursor-pointer rounded-full border-[#DCE5F2] font-semibold text-[#102651]"
          >
            <Copy className="size-3.5" aria-hidden="true" />
            Salin Tautan
          </Button>
          {activeUrl && (
            <Button
              asChild
              size="sm"
              className="h-10 flex-1 cursor-pointer rounded-full bg-[#102651] font-semibold text-white hover:bg-[#1B396C]"
            >
              <a href={activeUrl} target="_blank" rel="noopener noreferrer">
                Uji Buka Tautan
                <ExternalLink className="size-3.5" aria-hidden="true" />
              </a>
            </Button>
          )}
        </div>
      </div>

      {input.mode === "whatsapp" && input.message.trim() && (
        <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-4">
          <p className="mb-1.5 text-[11px] font-bold tracking-wide text-emerald-800 uppercase">
            Pratinjau Pesan Pelanggan
          </p>
          <p className="text-xs leading-relaxed whitespace-pre-line text-emerald-950">
            {input.message}
          </p>
        </div>
      )}
    </div>
  );
}
