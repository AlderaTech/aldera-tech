"use client";

import { useDropzone } from "react-dropzone";
import { RefreshCw, Trash2, Upload } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";
import type { ImageCompressOptions } from "@/lib/validations/free-tools";
import {
  MAX_BATCH_IMAGES,
  MAX_IMAGE_FILE_BYTES,
  formatFileSize,
} from "../../_utils/image-tools-shared";
import {
  COMPRESS_FORMAT_OPTIONS,
  MAX_WIDTH_PRESETS,
} from "../_utils/image-compressor";

type CompressControlsPanelProps = {
  options: ImageCompressOptions;
  itemCount: number;
  isProcessing: boolean;
  onOptionsChange: (next: ImageCompressOptions) => void;
  onAddFiles: (files: File[]) => void;
  onApplyAll: () => void;
  onClearAll: () => void;
};

export function CompressControlsPanel({
  options,
  itemCount,
  isProcessing,
  onOptionsChange,
  onAddFiles,
  onApplyAll,
  onClearAll,
}: CompressControlsPanelProps) {
  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    multiple: true,
    accept: {
      "image/jpeg": [".jpg", ".jpeg"],
      "image/png": [".png"],
      "image/webp": [".webp"],
    },
    maxSize: MAX_IMAGE_FILE_BYTES,
    onDropAccepted: (files) => onAddFiles(files),
  });

  return (
    <div className="space-y-6 rounded-2xl border border-[#DCE5F2] bg-white p-6 shadow-xs">
      <div className="flex items-center justify-between gap-2">
        <div>
          <h2 className="text-lg font-bold text-[#102651]">
            1. Pilih Foto & Pengaturan
          </h2>
          <p className="text-sm text-[#465872]">
            Hingga {MAX_BATCH_IMAGES} foto sekaligus (maks.{" "}
            {formatFileSize(MAX_IMAGE_FILE_BYTES)}/file).
          </p>
        </div>
        {itemCount > 0 && (
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={onClearAll}
            className="cursor-pointer rounded-full border-rose-200 text-rose-700 hover:bg-rose-50"
          >
            <Trash2 className="size-3.5" aria-hidden="true" />
            Bersihkan
          </Button>
        )}
      </div>

      <div
        {...getRootProps()}
        className={cn(
          "flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed p-6 text-center transition-colors",
          isDragActive
            ? "border-[#245FE5] bg-[#E6F0FC]"
            : "border-[#DCE5F2] bg-[#F5F8FD] hover:border-[#245FE5]"
        )}
      >
        <input
          {...getInputProps()}
          aria-label="Pilih satu atau banyak gambar untuk dikompres"
        />
        <div className="mb-3 flex size-12 items-center justify-center rounded-2xl bg-[#245FE5]/10 text-[#245FE5]">
          <Upload className="size-6" aria-hidden="true" />
        </div>
        <p className="text-sm font-bold text-[#102651]">
          Tarik foto ke sini atau klik untuk memilih banyak file
        </p>
        <p className="mt-1 text-xs text-[#465872]">
          JPG, PNG, WebP — otomatis dikompres langsung di browser
        </p>
      </div>

      <div className="space-y-2 border-t border-[#DCE5F2] pt-5">
        <p className="text-xs font-bold tracking-wide text-[#465872] uppercase">
          Format Output
        </p>
        <div className="grid gap-2">
          {COMPRESS_FORMAT_OPTIONS.map((fmt) => {
            const active = options.format === fmt.value;
            return (
              <button
                key={fmt.value}
                type="button"
                aria-pressed={active}
                onClick={() =>
                  onOptionsChange({ ...options, format: fmt.value })
                }
                className={cn(
                  "cursor-pointer rounded-xl border px-4 py-2.5 text-left text-sm font-semibold transition-colors",
                  active
                    ? "border-[#245FE5] bg-[#245FE5] text-white"
                    : "border-[#DCE5F2] bg-[#F5F8FD] text-[#102651] hover:border-[#245FE5]"
                )}
              >
                {fmt.label}
              </button>
            );
          })}
        </div>
      </div>

      {options.format !== "png" && (
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <Label
              htmlFor="compress-quality"
              className="text-sm font-semibold text-[#102651]"
            >
              Kualitas Gambar
            </Label>
            <span className="font-mono text-sm font-bold text-[#245FE5]">
              {options.quality}%
            </span>
          </div>
          <input
            id="compress-quality"
            type="range"
            min={10}
            max={100}
            step={2}
            value={options.quality}
            onChange={(e) =>
              onOptionsChange({ ...options, quality: Number(e.target.value) })
            }
            className="w-full cursor-pointer accent-[#245FE5]"
          />
          <p className="text-xs text-[#465872]">
            75–85% memberi hasil tajam dengan penghematan ukuran paling optimal.
          </p>
        </div>
      )}

      <div className="space-y-2">
        <p className="text-xs font-bold tracking-wide text-[#465872] uppercase">
          Lebar Maksimum (Resize Otomatis)
        </p>
        <div className="flex flex-wrap gap-2">
          {MAX_WIDTH_PRESETS.map((preset) => {
            const active = options.maxWidth === preset.value;
            return (
              <button
                key={preset.value}
                type="button"
                aria-pressed={active}
                onClick={() =>
                  onOptionsChange({ ...options, maxWidth: preset.value })
                }
                className={cn(
                  "cursor-pointer rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors",
                  active
                    ? "border-[#102651] bg-[#102651] text-white"
                    : "border-[#DCE5F2] bg-[#F5F8FD] text-[#102651] hover:border-[#245FE5]"
                )}
              >
                {preset.label}
              </button>
            );
          })}
        </div>
      </div>

      {itemCount > 0 && (
        <Button
          type="button"
          onClick={onApplyAll}
          disabled={isProcessing}
          className="h-11 w-full cursor-pointer rounded-full bg-[#102651] text-sm font-bold text-white hover:bg-[#1B396C]"
        >
          <RefreshCw className="size-4" aria-hidden="true" />
          Terapkan Pengaturan ke {itemCount} Foto
        </Button>
      )}
    </div>
  );
}
