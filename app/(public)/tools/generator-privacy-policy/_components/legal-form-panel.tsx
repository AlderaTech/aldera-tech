"use client";

import { RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";
import type { LegalGeneratorInput } from "@/lib/validations/free-tools";

type LegalFormPanelProps = {
  input: LegalGeneratorInput;
  onUpdateField: <K extends keyof LegalGeneratorInput>(
    field: K,
    value: LegalGeneratorInput[K]
  ) => void;
  onReset: () => void;
};

type LegalBooleanField =
  | "collectsIdentity"
  | "collectsAccount"
  | "collectsShipping"
  | "collectsPayment"
  | "usesCookiesAnalytics"
  | "usesPaymentGateway"
  | "usesShippingCourier"
  | "usesMessagingNotif";

const DATA_OPTIONS: Array<{
  field: LegalBooleanField;
  label: string;
}> = [
  { field: "collectsIdentity", label: "Nama, email & nomor WhatsApp/telepon" },
  { field: "collectsAccount", label: "Akun pengguna & fitur login" },
  { field: "collectsShipping", label: "Alamat pengiriman barang" },
  { field: "collectsPayment", label: "Riwayat transaksi & tagihan" },
  { field: "usesCookiesAnalytics", label: "Cookie & analitik kunjungan" },
];

const THIRD_PARTY_OPTIONS: Array<{
  field: LegalBooleanField;
  label: string;
}> = [
  {
    field: "usesPaymentGateway",
    label: "Payment gateway (Midtrans, Xendit, QRIS, dll.)",
  },
  { field: "usesShippingCourier", label: "Ekspedisi / kurir pengiriman" },
  { field: "usesMessagingNotif", label: "Notifikasi Email / WhatsApp / OTP" },
];

export function LegalFormPanel({
  input,
  onUpdateField,
  onReset,
}: LegalFormPanelProps) {
  return (
    <div className="space-y-6 rounded-2xl border border-[#DCE5F2] bg-white p-6 shadow-xs sm:p-7">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="inline-flex flex-wrap rounded-full border border-[#DCE5F2] bg-[#F5F8FD] p-1">
          {(
            [
              { id: "both", label: "Keduanya" },
              { id: "privacy", label: "Privacy Policy" },
              { id: "terms", label: "Terms of Service" },
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              aria-pressed={input.docKind === item.id}
              onClick={() => onUpdateField("docKind", item.id)}
              className={cn(
                "cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-bold transition-colors",
                input.docKind === item.id
                  ? "bg-[#245FE5] text-white"
                  : "text-[#465872] hover:text-[#102651]"
              )}
            >
              {item.label}
            </button>
          ))}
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

      <div className="grid gap-3.5 sm:grid-cols-2">
        <div className="space-y-1.5">
          <Label htmlFor="leg-biz" className="font-semibold text-[#102651]">
            Nama Bisnis / Perusahaan *
          </Label>
          <Input
            id="leg-biz"
            value={input.businessName}
            placeholder="PT Contoh Bisnis Digital"
            onChange={(e) => onUpdateField("businessName", e.target.value)}
            className="h-10 rounded-xl border-[#DCE5F2] text-base"
          />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="leg-site" className="font-semibold text-[#102651]">
            Nama Website / Aplikasi *
          </Label>
          <Input
            id="leg-site"
            value={input.siteName}
            placeholder="Toko Contoh"
            onChange={(e) => onUpdateField("siteName", e.target.value)}
            className="h-10 rounded-xl border-[#DCE5F2] text-base"
          />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="leg-url" className="font-semibold text-[#102651]">
            URL Website *
          </Label>
          <Input
            id="leg-url"
            value={input.siteUrl}
            placeholder="https://bisnisanda.id"
            onChange={(e) => onUpdateField("siteUrl", e.target.value)}
            className="h-10 rounded-xl border-[#DCE5F2] text-base"
          />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="leg-email" className="font-semibold text-[#102651]">
            Email Kontak Resmi *
          </Label>
          <Input
            id="leg-email"
            type="email"
            value={input.contactEmail}
            placeholder="halo@bisnisanda.id"
            onChange={(e) => onUpdateField("contactEmail", e.target.value)}
            className="h-10 rounded-xl border-[#DCE5F2] text-base"
          />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="leg-city" className="font-semibold text-[#102651]">
            Kota / Domisili (Opsional)
          </Label>
          <Input
            id="leg-city"
            value={input.city}
            placeholder="Jakarta, Indonesia"
            onChange={(e) => onUpdateField("city", e.target.value)}
            className="h-10 rounded-xl border-[#DCE5F2] text-base"
          />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="leg-date" className="font-semibold text-[#102651]">
            Tanggal Efektif
          </Label>
          <Input
            id="leg-date"
            type="date"
            value={input.effectiveDate}
            onChange={(e) => onUpdateField("effectiveDate", e.target.value)}
            className="h-10 rounded-xl border-[#DCE5F2] text-base"
          />
        </div>
      </div>

      <div className="space-y-2 border-t border-[#DCE5F2] pt-5">
        <p className="text-xs font-bold tracking-wide text-[#465872] uppercase">
          Jenis Platform
        </p>
        <div className="flex flex-wrap gap-2">
          {(
            [
              { id: "ecommerce", label: "Toko Online / E-Commerce" },
              { id: "company_profile", label: "Website Company Profile" },
              { id: "saas", label: "Aplikasi Web / SaaS" },
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              aria-pressed={input.platformType === item.id}
              onClick={() => onUpdateField("platformType", item.id)}
              className={cn(
                "cursor-pointer rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors",
                input.platformType === item.id
                  ? "border-[#102651] bg-[#102651] text-white"
                  : "border-[#DCE5F2] bg-[#F5F8FD] text-[#102651] hover:border-[#245FE5]"
              )}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-5 border-t border-[#DCE5F2] pt-5 sm:grid-cols-2">
        <div className="space-y-2.5">
          <p className="text-xs font-bold tracking-wide text-[#465872] uppercase">
            Data yang Dikumpulkan
          </p>
          {DATA_OPTIONS.map((opt) => {
            const checked = Boolean(input[opt.field]);
            return (
              <label
                key={opt.field}
                className="flex cursor-pointer items-start gap-2.5 text-sm text-[#102651]"
              >
                <Checkbox
                  checked={checked}
                  onCheckedChange={(val) =>
                    onUpdateField(opt.field, Boolean(val))
                  }
                  className="mt-0.5"
                />
                <span>{opt.label}</span>
              </label>
            );
          })}
        </div>

        <div className="space-y-2.5">
          <p className="text-xs font-bold tracking-wide text-[#465872] uppercase">
            Integrasi Pihak Ketiga
          </p>
          {THIRD_PARTY_OPTIONS.map((opt) => {
            const checked = Boolean(input[opt.field]);
            return (
              <label
                key={opt.field}
                className="flex cursor-pointer items-start gap-2.5 text-sm text-[#102651]"
              >
                <Checkbox
                  checked={checked}
                  onCheckedChange={(val) =>
                    onUpdateField(opt.field, Boolean(val))
                  }
                  className="mt-0.5"
                />
                <span>{opt.label}</span>
              </label>
            );
          })}
        </div>
      </div>
    </div>
  );
}
