"use client";

import { Upload, X } from "lucide-react";
import { Input } from "@/components/ui/input";
import type { FreeInvoiceInput } from "@/lib/validations/free-tools";

type InvoicePartiesSectionProps = {
  input: FreeInvoiceInput;
  logoDataUrl: string | null;
  onUpdateField: <K extends keyof FreeInvoiceInput>(
    field: K,
    value: FreeInvoiceInput[K]
  ) => void;
  onLogoFile: (file: File | null) => void;
  onClearLogo: () => void;
};

export function InvoicePartiesSection({
  input,
  logoDataUrl,
  onUpdateField,
  onLogoFile,
  onClearLogo,
}: InvoicePartiesSectionProps) {
  return (
    <div className="grid gap-6 border-t border-[#DCE5F2] pt-5 sm:grid-cols-2">
      <div className="space-y-3">
        <h2 className="text-sm font-bold tracking-wide text-[#245FE5] uppercase">
          Dari (Usaha Anda)
        </h2>
        <div className="flex items-center gap-3">
          <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-dashed border-[#245FE5]/50 bg-[#F5F8FD] px-3.5 py-2 text-xs font-semibold text-[#102651] hover:border-[#245FE5]">
            <Upload className="size-3.5 text-[#245FE5]" aria-hidden="true" />
            <span>{logoDataUrl ? "Ganti Logo" : "Logo Usaha (PNG/JPG)"}</span>
            <input
              type="file"
              accept="image/png,image/jpeg"
              className="sr-only"
              onChange={(e) => onLogoFile(e.target.files?.[0] ?? null)}
            />
          </label>
          {logoDataUrl && (
            <button
              type="button"
              onClick={onClearLogo}
              aria-label="Hapus logo"
              className="inline-flex cursor-pointer items-center gap-1 text-xs font-semibold text-rose-700 hover:underline"
            >
              <X className="size-3.5" aria-hidden="true" />
              Hapus
            </button>
          )}
        </div>
        <Input
          aria-label="Nama usaha atau pengirim"
          placeholder="Nama usaha / perusahaan *"
          value={input.senderName}
          onChange={(e) => onUpdateField("senderName", e.target.value)}
          className="h-10 rounded-xl border-[#DCE5F2] text-base"
        />
        <Input
          aria-label="Email pengirim"
          placeholder="Email usaha (opsional)"
          value={input.senderEmail}
          onChange={(e) => onUpdateField("senderEmail", e.target.value)}
          className="h-10 rounded-xl border-[#DCE5F2] text-base"
        />
        <Input
          aria-label="Nomor telepon pengirim"
          placeholder="No. WhatsApp / telepon (opsional)"
          value={input.senderPhone}
          onChange={(e) => onUpdateField("senderPhone", e.target.value)}
          className="h-10 rounded-xl border-[#DCE5F2] text-base"
        />
        <Input
          aria-label="Alamat pengirim"
          placeholder="Alamat usaha (opsional)"
          value={input.senderAddress}
          onChange={(e) => onUpdateField("senderAddress", e.target.value)}
          className="h-10 rounded-xl border-[#DCE5F2] text-base"
        />
      </div>

      <div className="space-y-3">
        <h2 className="text-sm font-bold tracking-wide text-[#245FE5] uppercase">
          Kepada (Klien)
        </h2>
        <Input
          aria-label="Nama klien atau penerima"
          placeholder="Nama klien / perusahaan *"
          value={input.clientName}
          onChange={(e) => onUpdateField("clientName", e.target.value)}
          className="h-10 rounded-xl border-[#DCE5F2] text-base"
        />
        <Input
          aria-label="Email klien"
          placeholder="Email klien (opsional)"
          value={input.clientEmail}
          onChange={(e) => onUpdateField("clientEmail", e.target.value)}
          className="h-10 rounded-xl border-[#DCE5F2] text-base"
        />
        <Input
          aria-label="Telepon klien"
          placeholder="No. telepon klien (opsional)"
          value={input.clientPhone}
          onChange={(e) => onUpdateField("clientPhone", e.target.value)}
          className="h-10 rounded-xl border-[#DCE5F2] text-base"
        />
        <Input
          aria-label="Alamat klien"
          placeholder="Alamat klien (opsional)"
          value={input.clientAddress}
          onChange={(e) => onUpdateField("clientAddress", e.target.value)}
          className="h-10 rounded-xl border-[#DCE5F2] text-base"
        />
      </div>
    </div>
  );
}
