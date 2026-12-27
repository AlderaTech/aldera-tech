"use client";

import Link from "next/link";
import { AlertTriangle, ArrowUpRight, Copy, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PUBLIC_ROUTES } from "@/lib/routes";
import {
  formatRupiah,
  type SellingCalculationResult,
} from "../_utils/selling-price-calc";

type SellingResultPanelProps = {
  result: SellingCalculationResult;
  channelLabel: string;
  monthlyUnits: number;
  onCopySummary: () => void;
};

export function SellingResultPanel({
  result,
  channelLabel,
  monthlyUnits,
  onCopySummary,
}: SellingResultPanelProps) {
  if (!result.ok) {
    return (
      <div
        role="alert"
        className="flex items-start gap-3 rounded-2xl border border-amber-300 bg-amber-50 p-6 text-amber-950"
      >
        <AlertTriangle className="mt-0.5 size-5 shrink-0" aria-hidden="true" />
        <div>
          <h2 className="font-bold">Kombinasi persentase perlu disesuaikan</h2>
          <p className="mt-1 text-sm">{result.error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <div className="rounded-2xl border border-[#245FE5]/25 bg-gradient-to-br from-[#102651] to-[#1B396C] p-6 text-white shadow-sm">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <p className="text-xs font-bold tracking-widest text-[#93C5FD] uppercase">
              Rekomendasi Harga Jual ({channelLabel})
            </p>
            <p className="mt-2 font-mono text-3xl font-extrabold tracking-tight sm:text-4xl">
              {formatRupiah(result.recommendedPrice)}
            </p>
          </div>
          <Button
            type="button"
            variant="secondary"
            size="sm"
            onClick={onCopySummary}
            className="cursor-pointer rounded-full bg-white/15 text-white hover:bg-white/25"
          >
            <Copy className="size-3.5" aria-hidden="true" />
            Salin Hasil
          </Button>
        </div>

        <div className="mt-5 grid grid-cols-2 gap-3 border-t border-white/15 pt-4">
          <div>
            <p className="text-xs text-white/70">Profit Bersih / Unit</p>
            <p className="mt-0.5 font-mono text-lg font-bold text-emerald-300">
              {formatRupiah(result.netProfitPerUnit)}
            </p>
          </div>
          <div>
            <p className="text-xs text-white/70">Margin / Markup</p>
            <p className="mt-0.5 font-mono text-lg font-bold text-white">
              {result.effectiveMarginPercent.toFixed(1)}%{" "}
              <span className="text-xs font-normal text-white/70">
                (markup {result.markupPercent.toFixed(1)}%)
              </span>
            </p>
          </div>
        </div>
      </div>

      <div className="rounded-2xl border border-[#DCE5F2] bg-white p-6">
        <h3 className="text-base font-bold text-[#102651]">
          Rincian Biaya per Unit
        </h3>
        <dl className="mt-4 space-y-2.5 text-sm">
          <BreakdownRow
            label="Modal Produk (HPP + Kemasan)"
            value={formatRupiah(result.totalProductCost)}
          />
          <BreakdownRow
            label="Biaya Admin Platform"
            value={`-${formatRupiah(result.adminFeeAmount)}`}
            muted
          />
          <BreakdownRow
            label="Biaya Layanan / Gratis Ongkir"
            value={`-${formatRupiah(result.serviceFeeAmount)}`}
            muted
          />
          {result.fixedFeeAmount > 0 && (
            <BreakdownRow
              label="Biaya Tetap per Pesanan"
              value={`-${formatRupiah(result.fixedFeeAmount)}`}
              muted
            />
          )}
          <BreakdownRow
            label="Budget Iklan / Affiliate"
            value={`-${formatRupiah(result.adsFeeAmount)}`}
            muted
          />
          {result.discountAmount > 0 && (
            <BreakdownRow
              label="Diskon / Voucher Toko"
              value={`-${formatRupiah(result.discountAmount)}`}
              muted
            />
          )}
          <div className="flex items-center justify-between border-t border-[#DCE5F2] pt-3 font-bold text-[#102651]">
            <dt>Proyeksi Profit ({monthlyUnits} unit/bulan)</dt>
            <dd className="font-mono text-emerald-700">
              {formatRupiah(result.monthlyProfit)}
            </dd>
          </div>
          <BreakdownRow
            label={`Estimasi Omzet (${monthlyUnits} unit/bulan)`}
            value={formatRupiah(result.monthlyRevenue)}
          />
          <BreakdownRow
            label="Total Potongan Platform / Bulan"
            value={formatRupiah(result.monthlyMarketplaceCut)}
          />
        </dl>
      </div>

      {result.monthlySavingsOnOwnWeb > 0 && (
        <div className="rounded-2xl border border-[#245FE5]/25 bg-[#F5F8FD] p-5">
          <div className="flex items-start gap-3">
            <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-[#245FE5] text-white">
              <TrendingUp className="size-5" aria-hidden="true" />
            </div>
            <div className="space-y-1.5">
              <p className="text-sm font-bold text-[#102651]">
                Potensi Hemat {formatRupiah(result.monthlySavingsOnOwnWeb)}
                /bulan di Website Sendiri
              </p>
              <p className="text-xs leading-relaxed text-[#465872]">
                Dengan harga jual dan volume {monthlyUnits} unit/bulan yang sama
                (asumsi biaya payment gateway {result.ownWebPaymentFeePercent}
                %), proyeksi profit bulanan di website toko sendiri mencapai{" "}
                <strong className="text-[#102651]">
                  {formatRupiah(result.ownWebMonthlyProfit)}
                </strong>
                .
              </p>
              <Link
                href={PUBLIC_ROUTES.calculatorWithSource(
                  "tool-kalkulator-savings"
                )}
                className="inline-flex items-center gap-1 pt-1 text-xs font-bold text-[#245FE5] hover:underline"
              >
                Simulasikan biaya pembuatan website toko
                <ArrowUpRight className="size-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function BreakdownRow({
  label,
  value,
  muted = false,
}: {
  label: string;
  value: string;
  muted?: boolean;
}) {
  return (
    <div className="flex items-center justify-between gap-3">
      <dt className="text-[#465872]">{label}</dt>
      <dd
        className={
          muted
            ? "font-mono font-medium text-rose-700"
            : "font-mono font-semibold text-[#102651]"
        }
      >
        {value}
      </dd>
    </div>
  );
}
