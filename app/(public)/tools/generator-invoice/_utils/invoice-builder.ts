import type { FreeInvoiceInput } from "@/lib/validations/free-tools";

export type ComputedInvoiceItem = {
  id: string;
  description: string;
  quantity: number;
  unitPrice: number;
  lineTotal: number;
};

export type FreeInvoiceTotals = {
  items: ComputedInvoiceItem[];
  subtotal: number;
  discountAmount: number;
  taxableAmount: number;
  taxAmount: number;
  grandTotal: number;
};

export function createDefaultInvoiceInput(
  issueDate: string,
  dueDate: string
): FreeInvoiceInput {
  return {
    docType: "INVOICE",
    number: "INV-2026-001",
    issueDate,
    dueDate,
    senderName: "Nama Usaha Anda",
    senderEmail: "finance@usahanda.id",
    senderPhone: "0812-3456-7890",
    senderAddress: "Jakarta, Indonesia",
    clientName: "PT Klien Contoh",
    clientEmail: "billing@klien.id",
    clientPhone: "",
    clientAddress: "Bandung, Indonesia",
    items: [
      {
        id: "item-1",
        description: "Jasa Pembuatan Landing Page Perusahaan",
        quantity: 1,
        unitPrice: 3500000,
      },
      {
        id: "item-2",
        description: "Setup Domain & Optimasi Kecepatan",
        quantity: 1,
        unitPrice: 750000,
      },
    ],
    discountPercent: 0,
    taxPercent: 11,
    paymentInfo: "Bank BCA 1234567890 a.n. Nama Usaha Anda",
    notes:
      "Terima kasih atas kepercayaan Anda. Pembayaran maksimal sesuai tanggal jatuh tempo.",
  };
}

export function calculateFreeInvoiceTotals(
  input: Pick<FreeInvoiceInput, "items" | "discountPercent" | "taxPercent">
): FreeInvoiceTotals {
  const items: ComputedInvoiceItem[] = input.items.map((item) => {
    const quantity =
      Number.isFinite(item.quantity) && item.quantity > 0 ? item.quantity : 0;
    const unitPrice =
      Number.isFinite(item.unitPrice) && item.unitPrice >= 0
        ? item.unitPrice
        : 0;
    return {
      id: item.id,
      description: item.description,
      quantity,
      unitPrice,
      lineTotal: Math.round(quantity * unitPrice),
    };
  });

  const subtotal = items.reduce((sum, item) => sum + item.lineTotal, 0);
  const clampedDiscount = Math.min(
    100,
    Math.max(0, input.discountPercent || 0)
  );
  const clampedTax = Math.min(100, Math.max(0, input.taxPercent || 0));

  const discountAmount = Math.round((subtotal * clampedDiscount) / 100);
  const taxableAmount = Math.max(0, subtotal - discountAmount);
  const taxAmount = Math.round((taxableAmount * clampedTax) / 100);
  const grandTotal = taxableAmount + taxAmount;

  return {
    items,
    subtotal,
    discountAmount,
    taxableAmount,
    taxAmount,
    grandTotal,
  };
}

export function buildInvoiceFilename(
  docType: FreeInvoiceInput["docType"],
  number: string
): string {
  const prefix = docType === "KWITANSI" ? "kwitansi" : "invoice";
  const sanitized = number
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9-_]+/g, "-")
    .replace(/^-+|-+$/g, "");
  return `${prefix}-${sanitized || "dokumen"}.pdf`;
}

export function formatIdr(amount: number): string {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(Number.isFinite(amount) ? amount : 0);
}

export function formatInvoiceDate(isoDate: string): string {
  if (!isoDate) return "-";
  const parsed = new Date(`${isoDate}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return isoDate;
  return new Intl.DateTimeFormat("id-ID", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(parsed);
}
