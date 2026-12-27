"use client";

import { RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import type { FreeInvoiceInput } from "@/lib/validations/free-tools";
import { InvoiceItemsSection } from "./invoice-items-section";
import { InvoicePartiesSection } from "./invoice-parties-section";

type InvoiceFormPanelProps = {
  input: FreeInvoiceInput;
  logoDataUrl: string | null;
  formError: string | null;
  onUpdateField: <K extends keyof FreeInvoiceInput>(
    field: K,
    value: FreeInvoiceInput[K]
  ) => void;
  onNumberChange: (
    field: "discountPercent" | "taxPercent",
    raw: string
  ) => void;
  onUpdateItem: (
    id: string,
    patch: Partial<FreeInvoiceInput["items"][number]>
  ) => void;
  onAddItem: () => void;
  onRemoveItem: (id: string) => void;
  onLogoFile: (file: File | null) => void;
  onClearLogo: () => void;
  onReset: () => void;
};

export function InvoiceFormPanel({
  input,
  logoDataUrl,
  formError,
  onUpdateField,
  onNumberChange,
  onUpdateItem,
  onAddItem,
  onRemoveItem,
  onLogoFile,
  onClearLogo,
  onReset,
}: InvoiceFormPanelProps) {
  return (
    <div className="space-y-6 rounded-2xl border border-[#DCE5F2] bg-white p-6 shadow-xs sm:p-7">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex rounded-full border border-[#DCE5F2] bg-[#F5F8FD] p-1">
          {(["INVOICE", "KWITANSI"] as const).map((type) => (
            <button
              key={type}
              type="button"
              aria-pressed={input.docType === type}
              onClick={() => onUpdateField("docType", type)}
              className={cn(
                "cursor-pointer rounded-full px-4 py-1.5 text-xs font-bold transition-colors",
                input.docType === type
                  ? "bg-[#245FE5] text-white"
                  : "text-[#465872] hover:text-[#102651]"
              )}
            >
              {type === "INVOICE" ? "Invoice" : "Kwitansi"}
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

      {formError && (
        <p
          role="alert"
          className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-medium text-rose-800"
        >
          {formError}
        </p>
      )}

      <div className="grid gap-4 sm:grid-cols-3">
        <div className="space-y-1.5">
          <Label htmlFor="inv-number" className="font-semibold text-[#102651]">
            Nomor Dokumen *
          </Label>
          <Input
            id="inv-number"
            value={input.number}
            placeholder="INV-2026-001"
            onChange={(e) => onUpdateField("number", e.target.value)}
            className="h-11 rounded-xl border-[#DCE5F2] text-base"
          />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="inv-issue" className="font-semibold text-[#102651]">
            Tanggal Terbit *
          </Label>
          <Input
            id="inv-issue"
            type="date"
            value={input.issueDate}
            onChange={(e) => onUpdateField("issueDate", e.target.value)}
            className="h-11 rounded-xl border-[#DCE5F2] text-base"
          />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="inv-due" className="font-semibold text-[#102651]">
            Jatuh Tempo (Opsional)
          </Label>
          <Input
            id="inv-due"
            type="date"
            value={input.dueDate}
            onChange={(e) => onUpdateField("dueDate", e.target.value)}
            className="h-11 rounded-xl border-[#DCE5F2] text-base"
          />
        </div>
      </div>

      <InvoicePartiesSection
        input={input}
        logoDataUrl={logoDataUrl}
        onUpdateField={onUpdateField}
        onLogoFile={onLogoFile}
        onClearLogo={onClearLogo}
      />

      <InvoiceItemsSection
        items={input.items}
        onUpdateItem={onUpdateItem}
        onAddItem={onAddItem}
        onRemoveItem={onRemoveItem}
      />

      <div className="grid gap-4 border-t border-[#DCE5F2] pt-5 sm:grid-cols-2">
        <div className="space-y-1.5">
          <Label
            htmlFor="inv-discount"
            className="font-semibold text-[#102651]"
          >
            Diskon (%)
          </Label>
          <Input
            id="inv-discount"
            type="number"
            min={0}
            max={100}
            step="0.5"
            value={input.discountPercent}
            onChange={(e) => onNumberChange("discountPercent", e.target.value)}
            className="h-10 rounded-xl border-[#DCE5F2] text-base"
          />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="inv-tax" className="font-semibold text-[#102651]">
            PPN / Pajak (%)
          </Label>
          <Input
            id="inv-tax"
            type="number"
            min={0}
            max={100}
            step="0.5"
            value={input.taxPercent}
            onChange={(e) => onNumberChange("taxPercent", e.target.value)}
            className="h-10 rounded-xl border-[#DCE5F2] text-base"
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <Label htmlFor="inv-payment" className="font-semibold text-[#102651]">
            Info Rekening / Pembayaran (Opsional)
          </Label>
          <Textarea
            id="inv-payment"
            rows={2}
            placeholder="Contoh: BCA 1234567890 a.n. Usaha Anda"
            value={input.paymentInfo}
            onChange={(e) => onUpdateField("paymentInfo", e.target.value)}
            className="rounded-xl border-[#DCE5F2] text-base"
          />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="inv-notes" className="font-semibold text-[#102651]">
            Catatan Tambahan (Opsional)
          </Label>
          <Textarea
            id="inv-notes"
            rows={2}
            placeholder="Catatan pembayaran atau ucapan terima kasih..."
            value={input.notes}
            onChange={(e) => onUpdateField("notes", e.target.value)}
            className="rounded-xl border-[#DCE5F2] text-base"
          />
        </div>
      </div>
    </div>
  );
}
