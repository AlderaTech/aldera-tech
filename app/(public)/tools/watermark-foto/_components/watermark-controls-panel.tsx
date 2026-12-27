"use client";

import { Image as ImageIcon, RotateCcw, Type, Upload, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";
import type { ImageWatermarkOptions } from "@/lib/validations/free-tools";
import { WATERMARK_COLOR_PRESETS } from "../_utils/watermark-renderer";
import {
  WatermarkPositionControls,
  WatermarkRangeControl,
} from "./watermark-position-controls";

type WatermarkControlsPanelProps = {
  options: ImageWatermarkOptions;
  logoDataUrl: string | null;
  onOptionsChange: (next: ImageWatermarkOptions) => void;
  onLogoFile: (file: File | null) => void;
  onClearLogo: () => void;
  onReset: () => void;
};

export function WatermarkControlsPanel({
  options,
  logoDataUrl,
  onOptionsChange,
  onLogoFile,
  onClearLogo,
  onReset,
}: WatermarkControlsPanelProps) {
  return (
    <div className="space-y-5 rounded-2xl border border-[#DCE5F2] bg-white p-6 shadow-xs">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="inline-flex rounded-full border border-[#DCE5F2] bg-[#F5F8FD] p-1">
          <button
            type="button"
            aria-pressed={options.mode === "text"}
            onClick={() => onOptionsChange({ ...options, mode: "text" })}
            className={cn(
              "inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold transition-colors",
              options.mode === "text"
                ? "bg-[#245FE5] text-white"
                : "text-[#465872] hover:text-[#102651]"
            )}
          >
            <Type className="size-3.5" aria-hidden="true" />
            Teks
          </button>
          <button
            type="button"
            aria-pressed={options.mode === "logo"}
            onClick={() => onOptionsChange({ ...options, mode: "logo" })}
            className={cn(
              "inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold transition-colors",
              options.mode === "logo"
                ? "bg-[#245FE5] text-white"
                : "text-[#465872] hover:text-[#102651]"
            )}
          >
            <ImageIcon className="size-3.5" aria-hidden="true" />
            Logo PNG
          </button>
        </div>

        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={onReset}
          className="cursor-pointer rounded-full border-[#DCE5F2] text-[#102651]"
        >
          <RotateCcw className="size-3.5" aria-hidden="true" />
          Reset
        </Button>
      </div>

      {options.mode === "text" ? (
        <div className="space-y-4">
          <div className="space-y-1.5">
            <Label htmlFor="wm-text" className="font-semibold text-[#102651]">
              Teks Watermark *
            </Label>
            <Input
              id="wm-text"
              maxLength={120}
              placeholder="Contoh: @tokoanda.id"
              value={options.text}
              onChange={(e) =>
                onOptionsChange({ ...options, text: e.target.value })
              }
              className="h-11 rounded-xl border-[#DCE5F2] text-base"
            />
          </div>

          <div className="space-y-2">
            <p className="text-xs font-bold tracking-wide text-[#465872] uppercase">
              Warna Teks
            </p>
            <div className="flex flex-wrap gap-2">
              {WATERMARK_COLOR_PRESETS.map((preset) => (
                <button
                  key={preset.value}
                  type="button"
                  aria-pressed={options.color === preset.value}
                  onClick={() =>
                    onOptionsChange({ ...options, color: preset.value })
                  }
                  className={cn(
                    "inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold",
                    options.color === preset.value
                      ? "border-[#245FE5] bg-[#E6F0FC] text-[#102651]"
                      : "border-[#DCE5F2] bg-white text-[#465872]"
                  )}
                >
                  <span
                    className="size-3 rounded-full border border-black/20"
                    style={{ backgroundColor: preset.value }}
                    aria-hidden="true"
                  />
                  {preset.label}
                </button>
              ))}
            </div>
          </div>

          <WatermarkRangeControl
            id="wm-font-size"
            label="Ukuran Teks"
            display={`${options.fontSizePercent}%`}
            min={2}
            max={14}
            step={0.5}
            value={options.fontSizePercent}
            onChange={(val) =>
              onOptionsChange({ ...options, fontSizePercent: val })
            }
          />
        </div>
      ) : (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-3">
            <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-dashed border-[#245FE5]/50 bg-[#F5F8FD] px-4 py-2.5 text-xs font-semibold text-[#102651] hover:border-[#245FE5]">
              <Upload className="size-4 text-[#245FE5]" aria-hidden="true" />
              <span>{logoDataUrl ? "Ganti Logo" : "Pilih Logo PNG/WebP"}</span>
              <input
                type="file"
                accept="image/png,image/webp,image/jpeg"
                className="sr-only"
                onChange={(e) => onLogoFile(e.target.files?.[0] ?? null)}
              />
            </label>
            {logoDataUrl && (
              <button
                type="button"
                onClick={onClearLogo}
                className="inline-flex cursor-pointer items-center gap-1 text-xs font-semibold text-rose-700 hover:underline"
              >
                <X className="size-3.5" aria-hidden="true" />
                Hapus Logo
              </button>
            )}
          </div>

          <WatermarkRangeControl
            id="wm-logo-scale"
            label="Skala Lebar Logo"
            display={`${options.logoScalePercent}%`}
            min={6}
            max={45}
            step={1}
            value={options.logoScalePercent}
            onChange={(val) =>
              onOptionsChange({ ...options, logoScalePercent: val })
            }
          />
        </div>
      )}

      <WatermarkPositionControls
        options={options}
        onOptionsChange={onOptionsChange}
      />
    </div>
  );
}
