"use client";

import { RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";
import type { SellingCalculatorInput } from "@/lib/validations/free-tools";
import {
  CHANNEL_PRESETS,
  type ChannelPreset,
  type ChannelPresetId,
} from "../_utils/selling-price-calc";

type SellingInputPanelProps = {
  input: SellingCalculatorInput;
  activePreset: ChannelPreset;
  onSelectChannel: (id: ChannelPresetId) => void;
  onNumberChange: <K extends keyof SellingCalculatorInput>(
    field: K,
    raw: string
  ) => void;
  onTargetModeChange: (mode: SellingCalculatorInput["targetMode"]) => void;
  onReset: () => void;
};

export function SellingInputPanel({
  input,
  activePreset,
  onSelectChannel,
  onNumberChange,
  onTargetModeChange,
  onReset,
}: SellingInputPanelProps) {
  return (
    <div className="rounded-2xl border border-[#DCE5F2] bg-white p-6 shadow-xs sm:p-7">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-bold text-[#102651]">
            1. Data Modal & Kanal Penjualan
          </h2>
          <p className="text-sm text-[#465872]">
            Pilih kanal jualan lalu sesuaikan biaya sesuai kategori toko Anda.
          </p>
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

      <div className="mb-6">
        <p className="mb-2 text-xs font-semibold tracking-wide text-[#465872] uppercase">
          Preset Kanal Penjualan
        </p>
        <div
          className="flex flex-wrap gap-2"
          role="group"
          aria-label="Preset kanal penjualan"
        >
          {CHANNEL_PRESETS.map((preset) => {
            const active = preset.id === input.channel;
            return (
              <button
                key={preset.id}
                type="button"
                aria-pressed={active}
                onClick={() => onSelectChannel(preset.id)}
                className={cn(
                  "min-h-10 cursor-pointer rounded-full border px-4 text-sm font-semibold transition-colors",
                  active
                    ? "border-[#245FE5] bg-[#245FE5] text-white"
                    : "border-[#DCE5F2] bg-[#F5F8FD] text-[#102651] hover:border-[#245FE5] hover:text-[#245FE5]"
                )}
              >
                {preset.label}
              </button>
            );
          })}
        </div>
        <p className="mt-2 text-xs text-[#465872]">{activePreset.note}</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <NumericField
          id="calc-hpp"
          label="HPP / Modal Produk *"
          suffix="Rp"
          placeholder="Contoh: 50000"
          value={input.hpp}
          onChange={(v) => onNumberChange("hpp", v)}
        />
        <NumericField
          id="calc-packaging"
          label="Biaya Kemasan & Operasional"
          suffix="Rp"
          placeholder="Contoh: 3000"
          value={input.packagingCost}
          onChange={(v) => onNumberChange("packagingCost", v)}
        />
        <NumericField
          id="calc-admin-fee"
          label="Biaya Admin Platform"
          suffix="%"
          step="0.1"
          placeholder="Contoh: 6"
          value={input.adminFeePercent}
          onChange={(v) => onNumberChange("adminFeePercent", v)}
        />
        <NumericField
          id="calc-service-fee"
          label="Biaya Layanan / Gratis Ongkir"
          suffix="%"
          step="0.1"
          placeholder="Contoh: 4"
          value={input.serviceFeePercent}
          onChange={(v) => onNumberChange("serviceFeePercent", v)}
        />
        <NumericField
          id="calc-ads-fee"
          label="Budget Iklan / Affiliate"
          suffix="%"
          step="0.1"
          placeholder="Contoh: 5"
          value={input.adsFeePercent}
          onChange={(v) => onNumberChange("adsFeePercent", v)}
        />
        <NumericField
          id="calc-discount"
          label="Diskon / Voucher Toko"
          suffix="%"
          step="0.1"
          placeholder="Contoh: 0"
          value={input.discountPercent}
          onChange={(v) => onNumberChange("discountPercent", v)}
        />
        <NumericField
          id="calc-fixed-fee"
          label="Biaya Tetap per Pesanan"
          suffix="Rp"
          placeholder="Contoh: 1250"
          value={input.fixedFee}
          onChange={(v) => onNumberChange("fixedFee", v)}
        />
        <NumericField
          id="calc-monthly-units"
          label="Target Penjualan / Bulan"
          suffix="unit"
          placeholder="Contoh: 100"
          value={input.monthlyUnits}
          onChange={(v) => onNumberChange("monthlyUnits", v)}
        />
      </div>

      <div className="mt-6 rounded-xl border border-[#DCE5F2] bg-[#F5F8FD] p-4">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <span className="text-sm font-bold text-[#102651]">
            Target Keuntungan Bersih
          </span>
          <div className="inline-flex rounded-full border border-[#DCE5F2] bg-white p-1">
            <button
              type="button"
              onClick={() => onTargetModeChange("margin_percent")}
              aria-pressed={input.targetMode === "margin_percent"}
              className={cn(
                "cursor-pointer rounded-full px-3 py-1 text-xs font-semibold transition-colors",
                input.targetMode === "margin_percent"
                  ? "bg-[#102651] text-white"
                  : "text-[#465872] hover:text-[#102651]"
              )}
            >
              Margin (%)
            </button>
            <button
              type="button"
              onClick={() => onTargetModeChange("profit_nominal")}
              aria-pressed={input.targetMode === "profit_nominal"}
              className={cn(
                "cursor-pointer rounded-full px-3 py-1 text-xs font-semibold transition-colors",
                input.targetMode === "profit_nominal"
                  ? "bg-[#102651] text-white"
                  : "text-[#465872] hover:text-[#102651]"
              )}
            >
              Profit (Rp)
            </button>
          </div>
        </div>

        <NumericField
          id="calc-target-value"
          label={
            input.targetMode === "margin_percent"
              ? "Persentase Margin Bersih Diinginkan"
              : "Nominal Profit Bersih per Unit"
          }
          suffix={input.targetMode === "margin_percent" ? "%" : "Rp"}
          step={input.targetMode === "margin_percent" ? "0.5" : "500"}
          placeholder={
            input.targetMode === "margin_percent"
              ? "Contoh: 25"
              : "Contoh: 20000"
          }
          value={input.targetValue}
          onChange={(v) => onNumberChange("targetValue", v)}
        />
      </div>
    </div>
  );
}

function NumericField({
  id,
  label,
  suffix,
  step = "1",
  placeholder,
  value,
  onChange,
}: {
  id: string;
  label: string;
  suffix: string;
  step?: string;
  placeholder: string;
  value: number;
  onChange: (value: string) => void;
}) {
  return (
    <div className="space-y-1.5">
      <Label htmlFor={id} className="text-sm font-semibold text-[#102651]">
        {label}
      </Label>
      <div className="relative">
        <Input
          id={id}
          type="number"
          min={0}
          step={step}
          value={value}
          placeholder={placeholder}
          onChange={(e) => onChange(e.target.value)}
          className="h-11 rounded-xl border-[#DCE5F2] bg-white pr-14 text-base text-[#102651]"
        />
        <span className="pointer-events-none absolute top-1/2 right-3.5 -translate-y-1/2 text-xs font-bold text-[#465872]">
          {suffix}
        </span>
      </div>
    </div>
  );
}
