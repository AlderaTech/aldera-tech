import { describe, expect, it } from "bun:test";
import {
  buildInvoiceFilename,
  calculateFreeInvoiceTotals,
  formatInvoiceDate,
} from "./invoice-builder";

describe("invoice-builder", () => {
  it("computes subtotal, discount, PPN after discount, and grand total", () => {
    const totals = calculateFreeInvoiceTotals({
      items: [
        { id: "1", description: "Desain Web", quantity: 2, unitPrice: 1000000 },
        { id: "2", description: "Setup SEO", quantity: 1, unitPrice: 500000 },
      ],
      discountPercent: 10,
      taxPercent: 11,
    });

    expect(totals.subtotal).toBe(2500000);
    expect(totals.discountAmount).toBe(250000);
    expect(totals.taxableAmount).toBe(2250000);
    expect(totals.taxAmount).toBe(247500);
    expect(totals.grandTotal).toBe(2497500);
  });

  it("builds safe filenames for invoice and kwitansi", () => {
    expect(buildInvoiceFilename("INVOICE", "INV/2026/001")).toBe(
      "invoice-inv-2026-001.pdf"
    );
    expect(buildInvoiceFilename("KWITANSI", " KWT 42 ")).toBe(
      "kwitansi-kwt-42.pdf"
    );
    expect(buildInvoiceFilename("INVOICE", "   ")).toBe("invoice-dokumen.pdf");
  });

  it("formats valid ISO dates and falls back gracefully on invalid input", () => {
    expect(formatInvoiceDate("")).toBe("-");
    expect(formatInvoiceDate("invalid")).toBe("invalid");
    expect(formatInvoiceDate("2026-12-27")).toContain("2026");
  });
});
