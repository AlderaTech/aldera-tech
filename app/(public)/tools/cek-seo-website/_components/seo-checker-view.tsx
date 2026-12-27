"use client";

import type { FormEvent } from "react";
import { AlertTriangle, Globe, Loader2, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import { useSeoChecker } from "../_hooks/use-seo-checker";
import { SeoChecklistCard } from "./seo-checklist-card";
import { SeoReportSummary } from "./seo-report-summary";

export function SeoCheckerView() {
  const { urlInput, status, report, errorMessage, setUrlInput, runCheck } =
    useSeoChecker();

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    void runCheck();
  }

  return (
    <div className="space-y-6">
      <form
        onSubmit={handleSubmit}
        className="rounded-2xl border border-[#DCE5F2] bg-white p-6 shadow-xs sm:p-7"
      >
        <Label
          htmlFor="seo-url-input"
          className="text-sm font-bold text-[#102651]"
        >
          Masukkan URL Website Publik *
        </Label>
        <div className="mt-2 flex flex-col gap-3 sm:flex-row">
          <div className="relative flex-1">
            <Globe
              className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-[#465872]"
              aria-hidden="true"
            />
            <Input
              id="seo-url-input"
              type="text"
              inputMode="url"
              placeholder="Contoh: https://aldera.tech atau bisnisanda.id"
              value={urlInput}
              onChange={(e) => setUrlInput(e.target.value)}
              disabled={status === "loading"}
              className="h-12 rounded-xl border-[#DCE5F2] pl-10 text-base text-[#102651]"
            />
          </div>
          <Button
            type="submit"
            disabled={status === "loading"}
            className="h-12 cursor-pointer rounded-xl bg-[#245FE5] px-7 text-sm font-bold text-white hover:bg-[#174DC7]"
          >
            {status === "loading" ? (
              <>
                <Loader2 className="size-4 animate-spin" aria-hidden="true" />
                Menganalisis...
              </>
            ) : (
              <>
                <Search className="size-4" aria-hidden="true" />
                Periksa SEO
              </>
            )}
          </Button>
        </div>

        <div className="mt-3 flex flex-wrap items-center gap-2 text-xs text-[#465872]">
          <span>Ingin mencoba cepat?</span>
          <button
            type="button"
            disabled={status === "loading"}
            onClick={() => void runCheck("https://aldera.tech")}
            className="cursor-pointer rounded-full border border-[#DCE5F2] bg-[#F5F8FD] px-3 py-1 font-semibold text-[#245FE5] hover:border-[#245FE5]"
          >
            Coba cek aldera.tech
          </button>
        </div>
      </form>

      {status === "loading" && (
        <div
          aria-busy="true"
          className="space-y-4 rounded-2xl border border-[#DCE5F2] bg-white p-6"
        >
          <Skeleton className="h-28 w-full rounded-xl" />
          <div className="grid gap-4 sm:grid-cols-2">
            <Skeleton className="h-36 w-full rounded-xl" />
            <Skeleton className="h-36 w-full rounded-xl" />
          </div>
          <Skeleton className="h-44 w-full rounded-xl" />
        </div>
      )}

      {status === "error" && errorMessage && (
        <div
          role="alert"
          className="flex items-start gap-3 rounded-2xl border border-amber-300 bg-amber-50 p-5 text-sm text-amber-950"
        >
          <AlertTriangle
            className="mt-0.5 size-5 shrink-0"
            aria-hidden="true"
          />
          <div>
            <p className="font-bold">Pemeriksaan belum dapat diselesaikan</p>
            <p className="mt-0.5">{errorMessage}</p>
          </div>
        </div>
      )}

      {status === "done" && report && (
        <div className="space-y-6">
          <SeoReportSummary report={report} />
          <SeoChecklistCard checks={report.checks} />
        </div>
      )}
    </div>
  );
}
