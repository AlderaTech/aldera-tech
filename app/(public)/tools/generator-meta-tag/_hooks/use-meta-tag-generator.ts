"use client";

import { useMemo, useState } from "react";
import { toast } from "sonner";
import type { MetaTagGeneratorInput } from "@/lib/validations/free-tools";
import {
  DEFAULT_META_TAG_INPUT,
  buildHtmlMetaTags,
  buildNextJsMetadataCode,
} from "../_utils/meta-tag-builder";

export function useMetaTagGenerator() {
  const [input, setInput] = useState<MetaTagGeneratorInput>(
    DEFAULT_META_TAG_INPUT
  );
  const [codeTab, setCodeTab] = useState<"html" | "nextjs">("html");

  const htmlCode = useMemo(() => buildHtmlMetaTags(input), [input]);
  const nextjsCode = useMemo(() => buildNextJsMetadataCode(input), [input]);

  function updateField<K extends keyof MetaTagGeneratorInput>(
    field: K,
    value: MetaTagGeneratorInput[K]
  ) {
    setInput((prev) => ({ ...prev, [field]: value }));
  }

  function reset() {
    setInput(DEFAULT_META_TAG_INPUT);
    toast.success("Meta tag dikembalikan ke contoh awal.");
  }

  async function copyCode() {
    const content = codeTab === "nextjs" ? nextjsCode : htmlCode;
    try {
      await navigator.clipboard.writeText(content);
      toast.success(
        codeTab === "nextjs"
          ? "Kode Next.js Metadata disalin ke clipboard."
          : "Kode HTML Meta Tag disalin ke clipboard."
      );
    } catch {
      toast.error("Gagal menyalin ke clipboard di browser ini.");
    }
  }

  return {
    input,
    codeTab,
    htmlCode,
    nextjsCode,
    setCodeTab,
    updateField,
    reset,
    copyCode,
  };
}
