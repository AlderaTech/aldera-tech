"use client";

import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";
import type { ImageWatermarkOptions } from "@/lib/validations/free-tools";
import { WATERMARK_POSITIONS } from "../_utils/watermark-renderer";

export function WatermarkRangeControl({
  id,
  label,
  display,
  min,
  max,
  step,
  value,
  onChange,
}: {
  id: string;
  label: string;
  display: string;
  min: number;
  max: number;
  step: number;
  value: number;
  onChange: (value: number) => void;
}) {
  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between text-sm">
        <Label htmlFor={id} className="font-semibold text-[#102651]">
          {label}
        </Label>
        <span className="font-mono text-xs font-bold text-[#245FE5]">
          {display}
        </span>
      </div>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full cursor-pointer accent-[#245FE5]"
      />
    </div>
  );
}

export function WatermarkPositionControls({
  options,
  onOptionsChange,
}: {
  options: ImageWatermarkOptions;
  onOptionsChange: (next: ImageWatermarkOptions) => void;
}) {
  return (
    <div className="space-y-4 border-t border-[#DCE5F2] pt-4">
      <div className="space-y-2">
        <p className="text-xs font-bold tracking-wide text-[#465872] uppercase">
          Posisi Watermark
        </p>
        <div className="flex flex-wrap gap-2">
          {WATERMARK_POSITIONS.map((pos) => (
            <button
              key={pos.value}
              type="button"
              aria-pressed={options.position === pos.value}
              onClick={() =>
                onOptionsChange({ ...options, position: pos.value })
              }
              className={cn(
                "cursor-pointer rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors",
                options.position === pos.value
                  ? "border-[#245FE5] bg-[#245FE5] text-white"
                  : "border-[#DCE5F2] bg-[#F5F8FD] text-[#102651] hover:border-[#245FE5]"
              )}
            >
              {pos.label}
            </button>
          ))}
        </div>
      </div>

      <WatermarkRangeControl
        id="wm-opacity"
        label="Transparansi (Opasitas)"
        display={`${Math.round(options.opacity * 100)}%`}
        min={0.1}
        max={1}
        step={0.05}
        value={options.opacity}
        onChange={(val) => onOptionsChange({ ...options, opacity: val })}
      />

      <WatermarkRangeControl
        id="wm-rotation"
        label="Kemiringan (Rotasi)"
        display={`${options.rotation}°`}
        min={-45}
        max={45}
        step={3}
        value={options.rotation}
        onChange={(val) => onOptionsChange({ ...options, rotation: val })}
      />

      <div className="space-y-2">
        <p className="text-xs font-bold tracking-wide text-[#465872] uppercase">
          Format Hasil
        </p>
        <div className="flex gap-2">
          {(["webp", "jpeg", "png"] as const).map((fmt) => (
            <button
              key={fmt}
              type="button"
              aria-pressed={options.outputFormat === fmt}
              onClick={() => onOptionsChange({ ...options, outputFormat: fmt })}
              className={cn(
                "cursor-pointer rounded-full border px-4 py-1.5 text-xs font-bold uppercase",
                options.outputFormat === fmt
                  ? "border-[#102651] bg-[#102651] text-white"
                  : "border-[#DCE5F2] bg-[#F5F8FD] text-[#102651]"
              )}
            >
              {fmt === "jpeg" ? "JPG" : fmt}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
