"use client";

import { useMemo, useState } from "react";
import { toast } from "sonner";
import type { SellingCalculatorInput } from "@/lib/validations/free-tools";
import {
  CHANNEL_PRESETS,
  DEFAULT_SELLING_INPUT,
  calculateSellingPrice,
  formatRupiah,
  type ChannelPresetId,
} from "../_utils/selling-price-calc";

export function useSellingCalculator() {
  const [input, setInput] = useState<SellingCalculatorInput>(
    DEFAULT_SELLING_INPUT
  );

  const result = useMemo(() => calculateSellingPrice(input), [input]);

  const activePreset = useMemo(
    () =>
      CHANNEL_PRESETS.find((preset) => preset.id === input.channel) ??
      CHANNEL_PRESETS[0],
    [input.channel]
  );

  function selectChannel(channelId: ChannelPresetId) {
    const preset = CHANNEL_PRESETS.find((p) => p.id === channelId);
    if (!preset) return;
    setInput((prev) => ({
      ...prev,
      channel: preset.id,
      adminFeePercent: preset.adminFeePercent,
      serviceFeePercent: preset.serviceFeePercent,
      fixedFee: preset.fixedFee,
    }));
  }

  function updateNumberField<K extends keyof SellingCalculatorInput>(
    field: K,
    raw: string
  ) {
    const parsed = raw === "" ? 0 : Number(raw);
    if (!Number.isFinite(parsed) || parsed < 0) return;
    setInput((prev) => ({
      ...prev,
      [field]:
        field === "monthlyUnits" ? Math.max(1, Math.floor(parsed)) : parsed,
    }));
  }

  function setTargetMode(mode: SellingCalculatorInput["targetMode"]) {
    setInput((prev) => ({
      ...prev,
      targetMode: mode,
      targetValue: mode === "margin_percent" ? 25 : 20000,
    }));
  }

  function reset() {
    setInput(DEFAULT_SELLING_INPUT);
    toast.success("Simulasi dikembalikan ke nilai awal.");
  }

  async function copySummary() {
    if (!result.ok) {
      toast.error(result.error);
      return;
    }

    const lines = [
      `Simulasi Harga Jual (${activePreset.label}) — Aldera Tech`,
      `• Modal (HPP + Kemasan): ${formatRupiah(result.totalProductCost)}`,
      `• Rekomendasi Harga Jual: ${formatRupiah(result.recommendedPrice)}`,
      `• Total Potongan Platform: ${formatRupiah(result.totalMarketplaceCut)}`,
      `• Profit Bersih / unit: ${formatRupiah(result.netProfitPerUnit)} (${result.effectiveMarginPercent.toFixed(1)}%)`,
      `• Proyeksi Profit (${input.monthlyUnits} unit/bln): ${formatRupiah(result.monthlyProfit)}`,
    ];

    try {
      await navigator.clipboard.writeText(lines.join("\n"));
      toast.success("Ringkasan simulasi disalin ke clipboard.");
    } catch {
      toast.error("Gagal menyalin ke clipboard di browser ini.");
    }
  }

  return {
    input,
    result,
    activePreset,
    selectChannel,
    updateNumberField,
    setTargetMode,
    reset,
    copySummary,
  };
}
