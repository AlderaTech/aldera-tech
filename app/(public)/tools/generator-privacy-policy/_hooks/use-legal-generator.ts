"use client";

import { useMemo, useState } from "react";
import { toast } from "sonner";
import type { LegalGeneratorInput } from "@/lib/validations/free-tools";
import { triggerBlobDownload } from "../../_utils/image-tools-shared";
import {
  createDefaultLegalInput,
  generateLegalDocument,
} from "../_utils/legal-doc-generator";

export function useLegalGenerator(defaultEffectiveDate: string) {
  const [input, setInput] = useState<LegalGeneratorInput>(() =>
    createDefaultLegalInput(defaultEffectiveDate)
  );
  const [viewTab, setViewTab] = useState<"preview" | "markdown" | "html">(
    "preview"
  );

  const result = useMemo(() => generateLegalDocument(input), [input]);

  function updateField<K extends keyof LegalGeneratorInput>(
    field: K,
    value: LegalGeneratorInput[K]
  ) {
    setInput((prev) => ({ ...prev, [field]: value }));
  }

  function reset() {
    setInput(createDefaultLegalInput(defaultEffectiveDate));
    toast.success("Formulir dikembalikan ke contoh awal.");
  }

  async function copyContent(format: "markdown" | "html") {
    if (!result.ok) {
      toast.error(result.error);
      return;
    }
    const text = format === "html" ? result.html : result.markdown;
    try {
      await navigator.clipboard.writeText(text);
      toast.success(
        format === "html"
          ? "Kode HTML disalin ke clipboard."
          : "Teks Markdown disalin ke clipboard."
      );
    } catch {
      toast.error("Gagal menyalin ke clipboard di browser ini.");
    }
  }

  function downloadFile(format: "markdown" | "html") {
    if (!result.ok) {
      toast.error(result.error);
      return;
    }
    const content = format === "html" ? result.html : result.markdown;
    const mime =
      format === "html"
        ? "text/html;charset=utf-8"
        : "text/markdown;charset=utf-8";
    const ext = format === "html" ? "html" : "md";
    const blob = new Blob([content], { type: mime });
    triggerBlobDownload(blob, `${result.filenameBase}.${ext}`);
    toast.success(`Berkas .${ext} berhasil diunduh.`);
  }

  return {
    input,
    viewTab,
    result,
    setViewTab,
    updateField,
    reset,
    copyContent,
    downloadFile,
  };
}
