"use client";

import { Download, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { FreeInvoiceInput } from "@/lib/validations/free-tools";
import {
  formatIdr,
  formatInvoiceDate,
  type FreeInvoiceTotals,
} from "../_utils/invoice-builder";

type InvoicePreviewPanelProps = {
  input: FreeInvoiceInput;
  totals: FreeInvoiceTotals;
  logoDataUrl: string | null;
  isGenerating: boolean;
  onDownloadPdf: () => void;
};

export function InvoicePreviewPanel({
  input,
  totals,
  logoDataUrl,
  isGenerating,
  onDownloadPdf,
}: InvoicePreviewPanelProps) {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-3 rounded-2xl border border-[#245FE5]/25 bg-[#102651] p-4 text-white">
        <div>
          <p className="text-xs text-white/75">Total Tagihan</p>
          <p className="font-mono text-2xl font-extrabold">
            {formatIdr(totals.grandTotal)}
          </p>
        </div>
        <Button
          type="button"
          onClick={onDownloadPdf}
          disabled={isGenerating}
          className="h-11 cursor-pointer rounded-full bg-[#245FE5] px-5 text-sm font-bold text-white hover:bg-[#174DC7]"
        >
          {isGenerating ? (
            <>
              <Loader2 className="size-4 animate-spin" aria-hidden="true" />
              Menyiapkan PDF...
            </>
          ) : (
            <>
              <Download className="size-4" aria-hidden="true" />
              Unduh PDF Gratis
            </>
          )}
        </Button>
      </div>

      <article
        aria-label="Pratinjau dokumen invoice"
        className="rounded-2xl border border-[#DCE5F2] bg-white p-6 text-sm shadow-sm sm:p-7"
      >
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#DCE5F2] pb-5">
          <div className="space-y-1">
            {logoDataUrl && (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={logoDataUrl}
                alt="Logo usaha"
                className="mb-2 max-h-12 w-auto object-contain"
              />
            )}
            <p className="text-base font-bold text-[#102651]">
              {input.senderName || "Nama Usaha Anda"}
            </p>
            {input.senderAddress && (
              <p className="text-xs text-[#465872]">{input.senderAddress}</p>
            )}
            {(input.senderEmail || input.senderPhone) && (
              <p className="text-xs text-[#465872]">
                {[input.senderEmail, input.senderPhone]
                  .filter(Boolean)
                  .join(" · ")}
              </p>
            )}
          </div>

          <div className="text-left sm:text-right">
            <p className="text-xl font-extrabold tracking-wide text-[#245FE5]">
              {input.docType}
            </p>
            <p className="mt-1 font-mono text-xs font-semibold text-[#102651]">
              {input.number || "-"}
            </p>
            <p className="mt-0.5 text-xs text-[#465872]">
              Terbit: {formatInvoiceDate(input.issueDate)}
            </p>
            {input.docType === "INVOICE" && input.dueDate && (
              <p className="text-xs text-[#465872]">
                Jatuh tempo: {formatInvoiceDate(input.dueDate)}
              </p>
            )}
          </div>
        </div>

        <div className="my-5 rounded-xl bg-[#F5F8FD] p-4">
          <p className="text-[11px] font-bold tracking-wider text-[#245FE5] uppercase">
            {input.docType === "KWITANSI"
              ? "Telah Diterima Dari"
              : "Ditagihkan Kepada"}
          </p>
          <p className="mt-1 font-bold text-[#102651]">
            {input.clientName || "Nama Klien"}
          </p>
          {input.clientAddress && (
            <p className="text-xs text-[#465872]">{input.clientAddress}</p>
          )}
          {(input.clientEmail || input.clientPhone) && (
            <p className="text-xs text-[#465872]">
              {[input.clientEmail, input.clientPhone]
                .filter(Boolean)
                .join(" · ")}
            </p>
          )}
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-[#DCE5F2] bg-[#102651] text-white">
                <th className="rounded-tl-lg px-3 py-2 font-semibold">Item</th>
                <th className="px-2 py-2 text-right font-semibold">Qty</th>
                <th className="rounded-tr-lg px-3 py-2 text-right font-semibold">
                  Subtotal
                </th>
              </tr>
            </thead>
            <tbody>
              {totals.items.map((item) => (
                <tr key={item.id} className="border-b border-[#DCE5F2]/70">
                  <td className="px-3 py-2.5 text-[#102651]">
                    <p className="font-medium">
                      {item.description || "(Belum diisi)"}
                    </p>
                    <p className="font-mono text-[11px] text-[#465872]">
                      {formatIdr(item.unitPrice)} / unit
                    </p>
                  </td>
                  <td className="px-2 py-2.5 text-right font-mono text-[#465872]">
                    {item.quantity}
                  </td>
                  <td className="px-3 py-2.5 text-right font-mono font-semibold text-[#102651]">
                    {formatIdr(item.lineTotal)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <dl className="mt-4 ml-auto max-w-60 space-y-1.5 text-xs">
          <div className="flex justify-between">
            <dt className="text-[#465872]">Subtotal</dt>
            <dd className="font-mono font-semibold text-[#102651]">
              {formatIdr(totals.subtotal)}
            </dd>
          </div>
          {totals.discountAmount > 0 && (
            <div className="flex justify-between">
              <dt className="text-[#465872]">
                Diskon ({input.discountPercent}%)
              </dt>
              <dd className="font-mono text-rose-700">
                -{formatIdr(totals.discountAmount)}
              </dd>
            </div>
          )}
          {totals.taxAmount > 0 && (
            <div className="flex justify-between">
              <dt className="text-[#465872]">PPN ({input.taxPercent}%)</dt>
              <dd className="font-mono text-[#102651]">
                {formatIdr(totals.taxAmount)}
              </dd>
            </div>
          )}
          <div className="flex justify-between border-t border-[#102651] pt-2 text-sm font-bold text-[#102651]">
            <dt>Total</dt>
            <dd className="font-mono">{formatIdr(totals.grandTotal)}</dd>
          </div>
        </dl>

        {(input.paymentInfo || input.notes) && (
          <div className="mt-5 space-y-2 border-t border-[#DCE5F2] pt-4 text-xs text-[#465872]">
            {input.paymentInfo && (
              <div>
                <p className="font-bold text-[#102651]">Informasi Pembayaran</p>
                <p className="whitespace-pre-line">{input.paymentInfo}</p>
              </div>
            )}
            {input.notes && (
              <div>
                <p className="font-bold text-[#102651]">Catatan</p>
                <p className="whitespace-pre-line">{input.notes}</p>
              </div>
            )}
          </div>
        )}
      </article>
    </div>
  );
}
