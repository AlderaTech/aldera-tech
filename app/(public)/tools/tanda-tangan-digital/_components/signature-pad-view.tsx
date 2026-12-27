"use client";

import { Copy, Download, PenTool, Trash2, Undo2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { cn } from "@/lib/utils";
import {
  CANVAS_LOGICAL_HEIGHT,
  CANVAS_LOGICAL_WIDTH,
  useSignaturePad,
} from "../_hooks/use-signature-pad";
import {
  SIGNATURE_INK_COLORS,
  SIGNATURE_STROKE_WIDTHS,
} from "../_utils/signature-canvas";

export function SignaturePadView() {
  const {
    canvasRef,
    hasSignature,
    inkColor,
    strokeWidth,
    autoCrop,
    isExporting,
    setInkColor,
    setStrokeWidth,
    setAutoCrop,
    handlePointerDown,
    handlePointerMove,
    finishStroke,
    undo,
    clear,
    downloadPng,
    copyImage,
  } = useSignaturePad();

  return (
    <div className="space-y-5 rounded-2xl border border-[#DCE5F2] bg-white p-6 shadow-xs sm:p-7">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#DCE5F2] pb-5">
        <div className="flex flex-wrap items-center gap-4">
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold tracking-wide text-[#465872] uppercase">
              Tinta
            </span>
            {SIGNATURE_INK_COLORS.map((ink) => (
              <button
                key={ink.id}
                type="button"
                aria-label={`Warna tinta ${ink.label}`}
                aria-pressed={inkColor === ink.hex}
                onClick={() => setInkColor(ink.hex)}
                className={cn(
                  "inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors",
                  inkColor === ink.hex
                    ? "border-[#245FE5] bg-[#E6F0FC] text-[#102651]"
                    : "border-[#DCE5F2] bg-white text-[#465872]"
                )}
              >
                <span
                  className="size-3 rounded-full"
                  style={{ backgroundColor: ink.hex }}
                  aria-hidden="true"
                />
                {ink.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs font-bold tracking-wide text-[#465872] uppercase">
              Pena
            </span>
            {SIGNATURE_STROKE_WIDTHS.map((opt) => (
              <button
                key={opt.id}
                type="button"
                aria-pressed={strokeWidth === opt.width}
                onClick={() => setStrokeWidth(opt.width)}
                className={cn(
                  "cursor-pointer rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors",
                  strokeWidth === opt.width
                    ? "border-[#102651] bg-[#102651] text-white"
                    : "border-[#DCE5F2] bg-[#F5F8FD] text-[#102651]"
                )}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Button
            type="button"
            variant="outline"
            size="sm"
            disabled={!hasSignature}
            onClick={undo}
            className="cursor-pointer rounded-full border-[#DCE5F2] text-[#102651]"
          >
            <Undo2 className="size-3.5" aria-hidden="true" />
            Undo
          </Button>
          <Button
            type="button"
            variant="outline"
            size="sm"
            disabled={!hasSignature}
            onClick={clear}
            className="cursor-pointer rounded-full border-rose-200 text-rose-700 hover:bg-rose-50"
          >
            <Trash2 className="size-3.5" aria-hidden="true" />
            Bersihkan
          </Button>
        </div>
      </div>

      <div className="relative overflow-hidden rounded-2xl border-2 border-dashed border-[#DCE5F2] bg-[repeating-conic-gradient(#f1f5f9_0%_25%,#ffffff_0%_50%)] bg-[length:18px_18px]">
        {!hasSignature && (
          <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center gap-1.5 text-center text-[#465872]">
            <PenTool className="size-7 opacity-40" aria-hidden="true" />
            <p className="text-sm font-semibold text-[#102651]">
              Gambar tanda tangan Anda di sini
            </p>
            <p className="text-xs">
              Mendukung mouse, trackpad, layar sentuh HP, dan stylus
            </p>
          </div>
        )}

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-10 bottom-12 border-b border-dashed border-[#94A3B8]/60"
        />

        <canvas
          ref={canvasRef}
          width={CANVAS_LOGICAL_WIDTH}
          height={CANVAS_LOGICAL_HEIGHT}
          aria-label="Kanvas gambar tanda tangan digital"
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={finishStroke}
          onPointerCancel={finishStroke}
          className="block h-64 w-full cursor-crosshair touch-none sm:h-72"
        />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
        <label className="inline-flex cursor-pointer items-center gap-2.5 text-sm font-medium text-[#102651]">
          <Switch checked={autoCrop} onCheckedChange={setAutoCrop} />
          <span>Auto-crop ruang kosong saat unduh</span>
        </label>

        <div className="flex flex-wrap gap-2.5">
          <Button
            type="button"
            disabled={!hasSignature || isExporting}
            onClick={() => downloadPng(false)}
            className="h-11 cursor-pointer rounded-full bg-[#245FE5] px-5 text-sm font-bold text-white hover:bg-[#174DC7]"
          >
            <Download className="size-4" aria-hidden="true" />
            Unduh PNG Transparan
          </Button>
          <Button
            type="button"
            variant="outline"
            disabled={!hasSignature || isExporting}
            onClick={() => downloadPng(true)}
            className="h-11 cursor-pointer rounded-full border-[#DCE5F2] px-5 text-sm font-bold text-[#102651]"
          >
            PNG Latar Putih
          </Button>
          <Button
            type="button"
            variant="outline"
            disabled={!hasSignature || isExporting}
            onClick={copyImage}
            className="h-11 cursor-pointer rounded-full border-[#DCE5F2] px-4 text-sm font-semibold text-[#102651]"
          >
            <Copy className="size-4" aria-hidden="true" />
            Salin
          </Button>
        </div>
      </div>
    </div>
  );
}
