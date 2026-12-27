"use client";

import { useState } from "react";
import { toast } from "sonner";
import { API_ROUTES } from "@/lib/routes";
import type { SeoAuditReport } from "@/lib/seo-html-analyzer";

type CheckerStatus = "idle" | "loading" | "done" | "error";

export function useSeoChecker() {
  const [urlInput, setUrlInput] = useState("");
  const [status, setStatus] = useState<CheckerStatus>("idle");
  const [report, setReport] = useState<SeoAuditReport | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  async function runCheck(targetUrl?: string) {
    const candidate = (targetUrl ?? urlInput).trim();
    if (!candidate) {
      const msg =
        "Masukkan URL website terlebih dahulu (contoh: https://bisnisanda.id).";
      setErrorMessage(msg);
      setStatus("error");
      toast.error(msg);
      return;
    }

    if (targetUrl) {
      setUrlInput(targetUrl);
    }

    setStatus("loading");
    setErrorMessage(null);

    try {
      const response = await fetch(API_ROUTES.seoCheck, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url: candidate }),
      });

      const payload: unknown = await response.json().catch(() => null);
      if (
        !response.ok ||
        !payload ||
        typeof payload !== "object" ||
        !("ok" in payload) ||
        payload.ok !== true ||
        !("report" in payload)
      ) {
        const errText =
          payload &&
          typeof payload === "object" &&
          "error" in payload &&
          typeof payload.error === "string"
            ? payload.error
            : "Gagal memeriksa URL website. Coba periksa alamatnya.";
        setStatus("error");
        setReport(null);
        setErrorMessage(errText);
        toast.error(errText);
        return;
      }

      setReport(payload.report as SeoAuditReport);
      setStatus("done");
      toast.success("Analisis SEO selesai.");
    } catch {
      const msg = "Koneksi terputus saat memeriksa website. Silakan coba lagi.";
      setStatus("error");
      setReport(null);
      setErrorMessage(msg);
      toast.error(msg);
    }
  }

  return {
    urlInput,
    status,
    report,
    errorMessage,
    setUrlInput,
    runCheck,
  };
}
