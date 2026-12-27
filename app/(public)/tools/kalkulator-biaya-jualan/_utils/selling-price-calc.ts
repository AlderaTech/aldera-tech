import {
  sellingCalculatorSchema,
  type SellingCalculatorInput,
} from "@/lib/validations/free-tools";

export type ChannelPresetId = SellingCalculatorInput["channel"];

export type ChannelPreset = {
  id: ChannelPresetId;
  label: string;
  adminFeePercent: number;
  serviceFeePercent: number;
  fixedFee: number;
  note: string;
};

export const CHANNEL_PRESETS: readonly ChannelPreset[] = [
  {
    id: "shopee",
    label: "Shopee",
    adminFeePercent: 6,
    serviceFeePercent: 4,
    fixedFee: 1250,
    note: "Estimasi umum admin + gratis ongkir XTRA; ubah sesuai kategori Anda.",
  },
  {
    id: "tokopedia",
    label: "Tokopedia",
    adminFeePercent: 6.5,
    serviceFeePercent: 3.5,
    fixedFee: 1000,
    note: "Estimasi umum Power Merchant / kategori populer; dapat disesuaikan.",
  },
  {
    id: "tiktok",
    label: "TikTok Shop",
    adminFeePercent: 6.5,
    serviceFeePercent: 4,
    fixedFee: 1250,
    note: "Estimasi umum komisi platform & layanan; belum termasuk affiliate.",
  },
  {
    id: "website",
    label: "Website Sendiri",
    adminFeePercent: 1.5,
    serviceFeePercent: 0,
    fixedFee: 0,
    note: "Asumsi biaya payment gateway (QRIS / VA ~1,5%) tanpa potongan marketplace.",
  },
  {
    id: "custom",
    label: "Kustom",
    adminFeePercent: 5,
    serviceFeePercent: 0,
    fixedFee: 0,
    note: "Atur seluruh persentase potongan sesuai skema penjualan Anda.",
  },
] as const;

export const DEFAULT_SELLING_INPUT: SellingCalculatorInput = {
  channel: "shopee",
  hpp: 50000,
  packagingCost: 3000,
  adminFeePercent: 6,
  serviceFeePercent: 4,
  adsFeePercent: 5,
  discountPercent: 0,
  fixedFee: 1250,
  targetMode: "margin_percent",
  targetValue: 25,
  monthlyUnits: 100,
};

export type SellingCalculationSuccess = {
  ok: true;
  recommendedPrice: number;
  totalProductCost: number;
  adminFeeAmount: number;
  serviceFeeAmount: number;
  adsFeeAmount: number;
  discountAmount: number;
  fixedFeeAmount: number;
  totalMarketplaceCut: number;
  totalDeductionPercent: number;
  netProfitPerUnit: number;
  effectiveMarginPercent: number;
  markupPercent: number;
  monthlyRevenue: number;
  monthlyProfit: number;
  monthlyMarketplaceCut: number;
  ownWebPaymentFeePercent: number;
  ownWebNetProfitPerUnit: number;
  ownWebMonthlyProfit: number;
  monthlySavingsOnOwnWeb: number;
};

export type SellingCalculationResult =
  SellingCalculationSuccess | { ok: false; error: string };

const OWN_WEB_GATEWAY_PERCENT = 1.5;

export function calculateSellingPrice(
  rawInput: SellingCalculatorInput
): SellingCalculationResult {
  const parsed = sellingCalculatorSchema.safeParse(rawInput);
  if (!parsed.success) {
    return {
      ok: false,
      error:
        parsed.error.issues[0]?.message ??
        "Periksa kembali angka yang dimasukkan.",
    };
  }

  const input = parsed.data;
  const totalProductCost = input.hpp + input.packagingCost;
  const totalDeductionPercent =
    input.adminFeePercent +
    input.serviceFeePercent +
    input.adsFeePercent +
    input.discountPercent;
  const deductionRate = totalDeductionPercent / 100;

  let recommendedPrice = 0;

  if (input.targetMode === "margin_percent") {
    const marginRate = input.targetValue / 100;
    const denominator = 1 - deductionRate - marginRate;
    if (denominator <= 0.0001) {
      return {
        ok: false,
        error:
          "Total persentase biaya potongan dan target margin tidak boleh mencapai atau melebihi 100%.",
      };
    }
    recommendedPrice = Math.ceil(
      (totalProductCost + input.fixedFee) / denominator
    );
  } else {
    const denominator = 1 - deductionRate;
    if (denominator <= 0.0001) {
      return {
        ok: false,
        error:
          "Total persentase potongan biaya tidak boleh mencapai atau melebihi 100%.",
      };
    }
    recommendedPrice = Math.ceil(
      (totalProductCost + input.fixedFee + input.targetValue) / denominator
    );
  }

  const adminFeeAmount = Math.round(
    (recommendedPrice * input.adminFeePercent) / 100
  );
  const serviceFeeAmount = Math.round(
    (recommendedPrice * input.serviceFeePercent) / 100
  );
  const adsFeeAmount = Math.round(
    (recommendedPrice * input.adsFeePercent) / 100
  );
  const discountAmount = Math.round(
    (recommendedPrice * input.discountPercent) / 100
  );
  const fixedFeeAmount = Math.round(input.fixedFee);

  const totalMarketplaceCut =
    adminFeeAmount + serviceFeeAmount + fixedFeeAmount;
  const totalDeductions = totalMarketplaceCut + adsFeeAmount + discountAmount;
  const netProfitPerUnit =
    recommendedPrice - totalProductCost - totalDeductions;

  const effectiveMarginPercent =
    recommendedPrice > 0 ? (netProfitPerUnit / recommendedPrice) * 100 : 0;
  const markupPercent =
    totalProductCost > 0 ? (netProfitPerUnit / totalProductCost) * 100 : 0;

  const monthlyRevenue = recommendedPrice * input.monthlyUnits;
  const monthlyProfit = netProfitPerUnit * input.monthlyUnits;
  const monthlyMarketplaceCut = totalMarketplaceCut * input.monthlyUnits;

  const ownWebGatewayFee = Math.round(
    (recommendedPrice * OWN_WEB_GATEWAY_PERCENT) / 100
  );
  const ownWebNetProfitPerUnit =
    recommendedPrice -
    totalProductCost -
    adsFeeAmount -
    discountAmount -
    ownWebGatewayFee;
  const ownWebMonthlyProfit = ownWebNetProfitPerUnit * input.monthlyUnits;
  const monthlySavingsOnOwnWeb = Math.max(
    0,
    ownWebMonthlyProfit - monthlyProfit
  );

  return {
    ok: true,
    recommendedPrice,
    totalProductCost,
    adminFeeAmount,
    serviceFeeAmount,
    adsFeeAmount,
    discountAmount,
    fixedFeeAmount,
    totalMarketplaceCut,
    totalDeductionPercent,
    netProfitPerUnit,
    effectiveMarginPercent,
    markupPercent,
    monthlyRevenue,
    monthlyProfit,
    monthlyMarketplaceCut,
    ownWebPaymentFeePercent: OWN_WEB_GATEWAY_PERCENT,
    ownWebNetProfitPerUnit,
    ownWebMonthlyProfit,
    monthlySavingsOnOwnWeb,
  };
}

export function formatRupiah(value: number): string {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(Number.isFinite(value) ? value : 0);
}
