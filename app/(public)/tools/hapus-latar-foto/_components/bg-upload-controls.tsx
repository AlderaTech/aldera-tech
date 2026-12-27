"use client";

import { useDropzone } from "react-dropzone";
import { RotateCcw, Sparkles, Upload } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
  MAX_BG_REMOVE_BYTES,
  formatFileSize,
} from "../../_utils/image-tools-shared";
import {
  BG_COLOR_PRESETS,
  type BgModelVariant,
} from "../_utils/bg-removal-helpers";

type BgUploadControlsProps = {
  sourceFile: File | null;
  model: BgModelVariant;
  bgColor: string | null;
  isProcessing: boolean;
  onSelectFile: (file: File | null) => void;
  onModelChange: (model: BgModelVariant) => void;
  onBgColorChange: (color: string | null) => void;
  onReset: () => void;
};

export function BgUploadControls({
  sourceFile,
  model,
  bgColor,
  isProcessing,
  onSelectFile,
  onModelChange,
  onBgColorChange,
  onReset,
}: BgUploadControlsProps) {
  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    multiple: false,
    disabled: isProcessing,
    accept: {
      "image/jpeg": [".jpg", ".jpeg"],
      "image/png": [".png"],
      "image/webp": [".webp"],
    },
    maxSize: MAX_BG_REMOVE_BYTES,
    onDropAccepted: (files) => onSelectFile(files[0] ?? null),
  });

  return (
    <div className="space-y-6 rounded-2xl border border-[#DCE5F2] bg-white p-6 shadow-xs">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-bold text-[#102651]">
            1. Unggah Foto & Atur Latar
          </h2>
          <p className="text-sm text-[#465872]">
            JPG, PNG, atau WebP hingga {formatFileSize(MAX_BG_REMOVE_BYTES)}.
          </p>
        </div>
        {sourceFile && (
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={onReset}
            className="cursor-pointer rounded-full border-[#DCE5F2] text-[#102651]"
          >
            <RotateCcw className="size-3.5" aria-hidden="true" />
            Ganti Foto
          </Button>
        )}
      </div>

      <div
        {...getRootProps()}
        className={cn(
          "flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed p-7 text-center transition-colors",
          isDragActive
            ? "border-[#245FE5] bg-[#E6F0FC]"
            : "border-[#DCE5F2] bg-[#F5F8FD] hover:border-[#245FE5]",
          isProcessing && "pointer-events-none opacity-60"
        )}
      >
        <input {...getInputProps()} aria-label="Pilih foto untuk hapus latar" />
        <div className="mb-3 flex size-12 items-center justify-center rounded-2xl bg-[#245FE5]/10 text-[#245FE5]">
          <Upload className="size-6" aria-hidden="true" />
        </div>
        <p className="text-sm font-bold text-[#102651]">
          {sourceFile
            ? sourceFile.name
            : "Tarik foto ke sini atau klik untuk memilih"}
        </p>
        <p className="mt-1 text-xs text-[#465872]">
          {sourceFile
            ? `Ukuran asli: ${formatFileSize(sourceFile.size)}`
            : "Cocok untuk foto produk UMKM, katalog marketplace, dan pasfoto"}
        </p>
      </div>

      <div className="space-y-2 border-t border-[#DCE5F2] pt-5">
        <p className="flex items-center gap-1.5 text-xs font-bold tracking-wide text-[#465872] uppercase">
          <Sparkles className="size-3.5 text-[#245FE5]" aria-hidden="true" />
          Mode Model AI
        </p>
        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            disabled={isProcessing}
            aria-pressed={model === "isnet_quint8"}
            onClick={() => onModelChange("isnet_quint8")}
            className={cn(
              "cursor-pointer rounded-xl border p-3 text-left transition-colors",
              model === "isnet_quint8"
                ? "border-[#245FE5] bg-[#E6F0FC] text-[#102651]"
                : "border-[#DCE5F2] bg-white text-[#465872] hover:border-[#245FE5]"
            )}
          >
            <p className="text-xs font-bold text-[#102651]">Cepat & Ringan</p>
            <p className="mt-0.5 text-[11px]">Ideal untuk HP & produk cepat</p>
          </button>
          <button
            type="button"
            disabled={isProcessing}
            aria-pressed={model === "isnet_fp16"}
            onClick={() => onModelChange("isnet_fp16")}
            className={cn(
              "cursor-pointer rounded-xl border p-3 text-left transition-colors",
              model === "isnet_fp16"
                ? "border-[#245FE5] bg-[#E6F0FC] text-[#102651]"
                : "border-[#DCE5F2] bg-white text-[#465872] hover:border-[#245FE5]"
            )}
          >
            <p className="text-xs font-bold text-[#102651]">Presisi Tinggi</p>
            <p className="mt-0.5 text-[11px]">
              Detail rambut & tepi lebih halus
            </p>
          </button>
        </div>
      </div>

      <div className="space-y-2.5 border-t border-[#DCE5F2] pt-5">
        <p className="text-xs font-bold tracking-wide text-[#465872] uppercase">
          Ganti Warna Latar Belakang
        </p>
        <div className="flex flex-wrap gap-2">
          {BG_COLOR_PRESETS.map((preset) => {
            const active = bgColor === preset.color;
            return (
              <button
                key={preset.id}
                type="button"
                aria-pressed={active}
                onClick={() => onBgColorChange(preset.color)}
                className={cn(
                  "inline-flex cursor-pointer items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors",
                  active
                    ? "border-[#245FE5] bg-[#245FE5] text-white"
                    : "border-[#DCE5F2] bg-[#F5F8FD] text-[#102651] hover:border-[#245FE5]"
                )}
              >
                <span
                  className={cn(
                    "size-3.5 rounded-full border border-black/15",
                    !preset.color &&
                      "bg-[repeating-conic-gradient(#cbd5e1_0%_25%,#ffffff_0%_50%)] bg-[length:8px_8px]"
                  )}
                  style={
                    preset.color ? { backgroundColor: preset.color } : undefined
                  }
                  aria-hidden="true"
                />
                {preset.label}
              </button>
            );
          })}

          <label className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#DCE5F2] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#102651] hover:border-[#245FE5]">
            <input
              type="color"
              aria-label="Pilih warna latar kustom"
              value={bgColor ?? "#FFFFFF"}
              onChange={(e) => onBgColorChange(e.target.value)}
              className="size-4 cursor-pointer rounded border-0 bg-transparent p-0"
            />
            Warna Kustom
          </label>
        </div>
      </div>
    </div>
  );
}
