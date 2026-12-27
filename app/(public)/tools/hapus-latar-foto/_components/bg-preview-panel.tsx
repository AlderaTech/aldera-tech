"use client";

import {
  AlertTriangle,
  Download,
  Eraser,
  Loader2,
  RefreshCw,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";

type BgPreviewPanelProps = {
  sourceUrl: string | null;
  cutoutUrl: string | null;
  bgColor: string | null;
  viewMode: "result" | "original";
  status: "idle" | "processing" | "done" | "error";
  progressLabel: string;
  progressPercent: number;
  errorMessage: string | null;
  isExporting: boolean;
  onViewModeChange: (mode: "result" | "original") => void;
  onRetry: () => void;
  onDownload: (format: "png" | "jpeg" | "webp") => void;
};

export function BgPreviewPanel({
  sourceUrl,
  cutoutUrl,
  bgColor,
  viewMode,
  status,
  progressLabel,
  progressPercent,
  errorMessage,
  isExporting,
  onViewModeChange,
  onRetry,
  onDownload,
}: BgPreviewPanelProps) {
  const previewSrc =
    viewMode === "original" || !cutoutUrl ? sourceUrl : cutoutUrl;
  const showTransparentGrid = viewMode === "result" && !!cutoutUrl && !bgColor;

  return (
    <div className="space-y-4 rounded-2xl border border-[#DCE5F2] bg-white p-6 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-lg font-bold text-[#102651]">
          2. Pratinjau & Unduh
        </h2>
        {cutoutUrl && (
          <div className="inline-flex rounded-full border border-[#DCE5F2] bg-[#F5F8FD] p-1">
            {(
              [
                { id: "result", label: "Hasil" },
                { id: "original", label: "Foto Asli" },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                aria-pressed={viewMode === tab.id}
                onClick={() => onViewModeChange(tab.id)}
                className={cn(
                  "cursor-pointer rounded-full px-3.5 py-1 text-xs font-bold transition-colors",
                  viewMode === tab.id
                    ? "bg-[#102651] text-white"
                    : "text-[#465872] hover:text-[#102651]"
                )}
              >
                {tab.label}
              </button>
            ))}
          </div>
        )}
      </div>

      <div
        className={cn(
          "relative flex min-h-80 items-center justify-center overflow-hidden rounded-2xl border border-[#DCE5F2] p-4",
          showTransparentGrid
            ? "bg-[repeating-conic-gradient(#e2e8f0_0%_25%,#ffffff_0%_50%)] bg-[length:20px_20px]"
            : "bg-[#F5F8FD]"
        )}
        style={
          viewMode === "result" && cutoutUrl && bgColor
            ? { backgroundColor: bgColor }
            : undefined
        }
      >
        {previewSrc ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={previewSrc}
            alt={
              viewMode === "original"
                ? "Pratinjau foto asli"
                : "Pratinjau foto tanpa latar belakang"
            }
            className={cn(
              "max-h-[26rem] w-auto rounded-lg object-contain transition-opacity",
              status === "processing" && "opacity-35"
            )}
          />
        ) : (
          <div className="flex flex-col items-center gap-2 py-12 text-center text-[#465872]">
            <Eraser className="size-10 opacity-40" aria-hidden="true" />
            <p className="text-sm font-semibold text-[#102651]">
              Belum ada foto dipilih
            </p>
            <p className="max-w-xs text-xs">
              Unggah foto produk atau pasfoto di panel kiri untuk mulai
              menghapus latar belakang secara otomatis.
            </p>
          </div>
        )}

        {status === "processing" && (
          <div className="absolute inset-x-4 bottom-4 rounded-xl border border-[#DCE5F2] bg-white/95 p-4 shadow-md backdrop-blur-xs">
            <div className="mb-2 flex items-center justify-between gap-2 text-xs font-semibold text-[#102651]">
              <span className="inline-flex items-center gap-2">
                <Loader2
                  className="size-4 animate-spin text-[#245FE5]"
                  aria-hidden="true"
                />
                {progressLabel || "Memproses foto..."}
              </span>
              <span className="font-mono text-[#245FE5]">
                {progressPercent}%
              </span>
            </div>
            <Progress value={progressPercent} className="h-2" />
          </div>
        )}
      </div>

      {status === "error" && errorMessage && (
        <div
          role="alert"
          className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-950"
        >
          <div className="flex items-start gap-2.5">
            <AlertTriangle
              className="mt-0.5 size-4 shrink-0"
              aria-hidden="true"
            />
            <span>{errorMessage}</span>
          </div>
          <Button
            type="button"
            size="sm"
            variant="outline"
            onClick={onRetry}
            className="cursor-pointer rounded-full border-amber-400 bg-white text-amber-950"
          >
            <RefreshCw className="size-3.5" aria-hidden="true" />
            Coba Lagi
          </Button>
        </div>
      )}

      <div className="flex flex-wrap gap-2.5 pt-1">
        <Button
          type="button"
          disabled={!cutoutUrl || status === "processing" || isExporting}
          onClick={() => onDownload("png")}
          className="h-11 flex-1 cursor-pointer rounded-full bg-[#245FE5] px-5 text-sm font-bold text-white hover:bg-[#174DC7]"
        >
          <Download className="size-4" aria-hidden="true" />
          Unduh PNG {bgColor ? "(Latar Warna)" : "(Transparan)"}
        </Button>
        <Button
          type="button"
          variant="outline"
          disabled={!cutoutUrl || status === "processing" || isExporting}
          onClick={() => onDownload("jpeg")}
          className="h-11 cursor-pointer rounded-full border-[#DCE5F2] px-5 text-sm font-bold text-[#102651] hover:border-[#245FE5] hover:text-[#245FE5]"
        >
          Unduh JPG
        </Button>
        <Button
          type="button"
          variant="outline"
          disabled={!cutoutUrl || status === "processing" || isExporting}
          onClick={() => onDownload("webp")}
          className="h-11 cursor-pointer rounded-full border-[#DCE5F2] px-5 text-sm font-bold text-[#102651] hover:border-[#245FE5] hover:text-[#245FE5]"
        >
          Unduh WebP
        </Button>
      </div>
    </div>
  );
}
