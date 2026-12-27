"use client";

import { Copy, Globe, Image as ImageIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { MetaTagGeneratorInput } from "@/lib/validations/free-tools";
import { extractDisplayHost } from "../_utils/meta-tag-builder";

type MetaTagPreviewPanelProps = {
  input: MetaTagGeneratorInput;
  codeTab: "html" | "nextjs";
  htmlCode: string;
  nextjsCode: string;
  onCodeTabChange: (tab: "html" | "nextjs") => void;
  onCopyCode: () => void;
};

export function MetaTagPreviewPanel({
  input,
  codeTab,
  htmlCode,
  nextjsCode,
  onCodeTabChange,
  onCopyCode,
}: MetaTagPreviewPanelProps) {
  const host = extractDisplayHost(input.canonicalUrl);
  const activeCode = codeTab === "nextjs" ? nextjsCode : htmlCode;

  return (
    <div className="space-y-5">
      <div className="rounded-2xl border border-[#DCE5F2] bg-white p-5 shadow-xs">
        <p className="mb-3 text-xs font-bold tracking-wide text-[#465872] uppercase">
          Pratinjau Hasil Pencarian Google
        </p>
        <div className="rounded-xl border border-[#DCE5F2] bg-[#F8FAFC] p-4">
          <div className="flex items-center gap-2 text-xs text-slate-600">
            <span className="flex size-6 items-center justify-center rounded-full bg-white shadow-2xs">
              <Globe className="size-3.5 text-[#245FE5]" aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <p className="truncate font-semibold text-slate-800">
                {input.siteName || host}
              </p>
              <p className="truncate text-[11px] text-slate-500">
                {input.canonicalUrl || `https://${host}`}
              </p>
            </div>
          </div>
          <p className="mt-2 line-clamp-1 text-base font-semibold text-[#1a0dab]">
            {input.title || "Judul Halaman Anda"}
          </p>
          <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-slate-600">
            {input.description ||
              "Tulis deskripsi meta yang jelas agar calon pengunjung tertarik mengklik website Anda di Google."}
          </p>
        </div>
      </div>

      <div className="rounded-2xl border border-[#DCE5F2] bg-white p-5 shadow-xs">
        <p className="mb-3 text-xs font-bold tracking-wide text-[#465872] uppercase">
          Pratinjau Kartu Share (WhatsApp / LinkedIn / X)
        </p>
        <div className="overflow-hidden rounded-xl border border-[#DCE5F2] bg-[#F8FAFC]">
          <div className="flex h-32 items-center justify-center bg-gradient-to-br from-[#E6F0FC] to-[#DCE5F2] px-4 text-center text-xs text-[#465872]">
            <div className="flex flex-col items-center gap-1.5">
              <ImageIcon className="size-6 text-[#245FE5]" aria-hidden="true" />
              <span className="max-w-xs truncate font-mono text-[11px]">
                {input.ogImageUrl.trim() || "Belum ada URL gambar og:image"}
              </span>
            </div>
          </div>
          <div className="p-3.5">
            <p className="text-[11px] font-semibold tracking-wide text-slate-500 uppercase">
              {host}
            </p>
            <p className="mt-0.5 line-clamp-1 text-sm font-bold text-[#102651]">
              {input.title || "Judul Halaman Anda"}
            </p>
            <p className="mt-0.5 line-clamp-2 text-xs text-[#465872]">
              {input.description || "Deskripsi OpenGraph halaman Anda."}
            </p>
          </div>
        </div>
      </div>

      <div className="rounded-2xl border border-[#DCE5F2] bg-white p-5 shadow-xs">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <div className="inline-flex rounded-full border border-[#DCE5F2] bg-[#F5F8FD] p-1">
            {(
              [
                { id: "html", label: "HTML <head>" },
                { id: "nextjs", label: "Next.js Metadata" },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                aria-pressed={codeTab === tab.id}
                onClick={() => onCodeTabChange(tab.id)}
                className={cn(
                  "cursor-pointer rounded-full px-3.5 py-1 text-xs font-bold transition-colors",
                  codeTab === tab.id
                    ? "bg-[#102651] text-white"
                    : "text-[#465872] hover:text-[#102651]"
                )}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <Button
            type="button"
            size="sm"
            onClick={onCopyCode}
            className="h-9 cursor-pointer rounded-full bg-[#245FE5] px-4 text-xs font-bold text-white hover:bg-[#174DC7]"
          >
            <Copy className="size-3.5" aria-hidden="true" />
            Salin Kode
          </Button>
        </div>

        <pre className="max-h-72 overflow-auto rounded-xl bg-[#0F263A] p-4 font-mono text-xs leading-relaxed text-slate-100">
          {activeCode}
        </pre>
      </div>
    </div>
  );
}
