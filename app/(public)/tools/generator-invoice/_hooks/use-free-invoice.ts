"use client";

import { useMemo, useState } from "react";
import { toast } from "sonner";
import {
  freeInvoiceSchema,
  type FreeInvoiceInput,
} from "@/lib/validations/free-tools";
import {
  buildInvoiceFilename,
  calculateFreeInvoiceTotals,
  createDefaultInvoiceInput,
} from "../_utils/invoice-builder";

const MAX_LOGO_BYTES = 2 * 1024 * 1024;
const ALLOWED_LOGO_TYPES = new Set(["image/png", "image/jpeg"]);

export function useFreeInvoice(
  defaultIssueDate: string,
  defaultDueDate: string
) {
  const [input, setInput] = useState<FreeInvoiceInput>(() =>
    createDefaultInvoiceInput(defaultIssueDate, defaultDueDate)
  );
  const [logoDataUrl, setLogoDataUrl] = useState<string | null>(null);
  const [formError, setFormError] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);

  const totals = useMemo(() => calculateFreeInvoiceTotals(input), [input]);

  function updateField<K extends keyof FreeInvoiceInput>(
    field: K,
    value: FreeInvoiceInput[K]
  ) {
    setFormError(null);
    setInput((prev) => ({ ...prev, [field]: value }));
  }

  function updateNumberField(
    field: "discountPercent" | "taxPercent",
    raw: string
  ) {
    const parsed = raw === "" ? 0 : Number(raw);
    if (!Number.isFinite(parsed) || parsed < 0 || parsed > 100) return;
    setFormError(null);
    setInput((prev) => ({ ...prev, [field]: parsed }));
  }

  function updateItem(
    id: string,
    patch: Partial<FreeInvoiceInput["items"][number]>
  ) {
    setFormError(null);
    setInput((prev) => ({
      ...prev,
      items: prev.items.map((item) =>
        item.id === id ? { ...item, ...patch } : item
      ),
    }));
  }

  function addItem() {
    setFormError(null);
    setInput((prev) => ({
      ...prev,
      items: [
        ...prev.items,
        {
          id: `item-${Date.now()}-${prev.items.length + 1}`,
          description: "",
          quantity: 1,
          unitPrice: 0,
        },
      ],
    }));
  }

  function removeItem(id: string) {
    setInput((prev) => {
      if (prev.items.length <= 1) return prev;
      return {
        ...prev,
        items: prev.items.filter((item) => item.id !== id),
      };
    });
  }

  function handleLogoFile(file: File | null) {
    if (!file) return;
    if (!ALLOWED_LOGO_TYPES.has(file.type)) {
      toast.error("Format logo harus PNG atau JPG.");
      return;
    }
    if (file.size > MAX_LOGO_BYTES) {
      toast.error("Ukuran logo maksimal 2 MB.");
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setLogoDataUrl(reader.result);
        toast.success("Logo usaha dipasang di pratinjau.");
      }
    };
    reader.onerror = () => {
      toast.error("Gagal membaca berkas logo.");
    };
    reader.readAsDataURL(file);
  }

  function clearLogo() {
    setLogoDataUrl(null);
  }

  function reset() {
    setInput(createDefaultInvoiceInput(defaultIssueDate, defaultDueDate));
    setLogoDataUrl(null);
    setFormError(null);
    toast.success("Formulir invoice dikembalikan ke contoh awal.");
  }

  async function downloadPdf() {
    const parsed = freeInvoiceSchema.safeParse(input);
    if (!parsed.success) {
      const msg =
        parsed.error.issues[0]?.message ??
        "Lengkapi data wajib terlebih dahulu.";
      setFormError(msg);
      toast.error(msg);
      return;
    }

    setIsGenerating(true);
    setFormError(null);
    try {
      const [{ pdf }, { FreeInvoicePdfDocument }] = await Promise.all([
        import("@react-pdf/renderer"),
        import("../_utils/invoice-pdf-document"),
      ]);

      const validData = parsed.data;
      const computedTotals = calculateFreeInvoiceTotals(validData);
      const blob = await pdf(
        FreeInvoicePdfDocument({
          data: validData,
          totals: computedTotals,
          logoDataUrl,
        })
      ).toBlob();

      const objectUrl = URL.createObjectURL(blob);
      const anchor = document.createElement("a");
      anchor.href = objectUrl;
      anchor.download = buildInvoiceFilename(
        validData.docType,
        validData.number
      );
      document.body.appendChild(anchor);
      anchor.click();
      anchor.remove();
      URL.revokeObjectURL(objectUrl);

      toast.success("Dokumen PDF berhasil diunduh.");
    } catch (error) {
      console.error("Failed to generate invoice PDF:", error);
      toast.error(
        "Gagal membuat PDF. Coba periksa logo atau muat ulang halaman."
      );
    } finally {
      setIsGenerating(false);
    }
  }

  return {
    input,
    totals,
    logoDataUrl,
    formError,
    isGenerating,
    updateField,
    updateNumberField,
    updateItem,
    addItem,
    removeItem,
    handleLogoFile,
    clearLogo,
    reset,
    downloadPdf,
  };
}
