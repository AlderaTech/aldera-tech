"use client";

import { AlertTriangle, Copy, Download, Info } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { GeneratedLegalResult } from "../_utils/legal-doc-generator";

type LegalPreviewPanelProps = {
  result: GeneratedLegalResult;
  viewTab: "preview" | "markdown" | "html";
  onTabChange: (tab: "preview" | "markdown" | "html") => void;
  onCopy: (format: "markdown" | "html") => void;
  onDownload: (format: "markdown" | "html") => void;
};

export function LegalPreviewPanel({
  result,
  viewTab,
  onTabChange,
  onCopy,
  onDownload,
}: LegalPreviewPanelProps) {
  if (!result.ok) {
    return (
      <div
        role="alert"
        className="flex items-start gap-3 rounded-2xl border border-amber-300 bg-amber-50 p-6 text-amber-950"
      >
        <AlertTriangle className="mt-0.5 size-5 shrink-0" aria-hidden="true" />
        <div>
          <h2 className="font-bold">Data wajib belum lengkap</h2>
          <p className="mt-1 text-sm">{result.error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4 rounded-2xl border border-[#DCE5F2] bg-white p-6 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#DCE5F2] pb-4">
        <div className="inline-flex rounded-full border border-[#DCE5F2] bg-[#F5F8FD] p-1">
          {(
            [
              { id: "preview", label: "Pratinjau" },
              { id: "html", label: "HTML" },
              { id: "markdown", label: "Markdown" },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              aria-pressed={viewTab === tab.id}
              onClick={() => onTabChange(tab.id)}
              className={cn(
                "cursor-pointer rounded-full px-3.5 py-1 text-xs font-bold transition-colors",
                viewTab === tab.id
                  ? "bg-[#102651] text-white"
                  : "text-[#465872] hover:text-[#102651]"
              )}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap gap-2">
          <Button
            type="button"
            size="sm"
            onClick={() => onCopy(viewTab === "html" ? "html" : "markdown")}
            className="h-9 cursor-pointer rounded-full bg-[#245FE5] px-4 text-xs font-bold text-white hover:bg-[#174DC7]"
          >
            <Copy className="size-3.5" aria-hidden="true" />
            Salin {viewTab === "html" ? "HTML" : "Teks/MD"}
          </Button>
          <Button
            type="button"
            size="sm"
            variant="outline"
            onClick={() => onDownload(viewTab === "html" ? "html" : "markdown")}
            className="h-9 cursor-pointer rounded-full border-[#DCE5F2] px-4 text-xs font-bold text-[#102651]"
          >
            <Download className="size-3.5" aria-hidden="true" />
            Unduh .{viewTab === "html" ? "html" : "md"}
          </Button>
        </div>
      </div>

      <div className="max-h-[34rem] overflow-y-auto rounded-xl border border-[#DCE5F2] bg-[#F5F8FD] p-5">
        {viewTab === "preview" ? (
          <article
            aria-label="Pratinjau dokumen legal"
            className="space-y-5 text-sm leading-relaxed text-[#102651]"
          >
            {result.sections.map((section) => (
              <section key={section.heading} className="space-y-2">
                <h3 className="text-base font-bold text-[#102651]">
                  {section.heading}
                </h3>
                {section.paragraphs.map((p, idx) => (
                  <p key={idx} className="text-[#465872]">
                    {p}
                  </p>
                ))}
                {section.bullets && section.bullets.length > 0 && (
                  <ul className="list-disc space-y-1 pl-5 text-[#465872]">
                    {section.bullets.map((b, idx) => (
                      <li key={idx}>{b}</li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </article>
        ) : (
          <pre className="font-mono text-xs leading-relaxed whitespace-pre-wrap text-[#102651]">
            {viewTab === "html" ? result.html : result.markdown}
          </pre>
        )}
      </div>

      <p className="flex items-start gap-2 rounded-xl bg-[#F5F8FD] p-3 text-xs text-[#465872]">
        <Info
          className="mt-0.5 size-4 shrink-0 text-[#245FE5]"
          aria-hidden="true"
        />
        <span>
          Dokumen ini adalah template awal untuk membantu operasional website
          Anda dan bukan pengganti nasihat hukum profesional.
        </span>
      </p>
    </div>
  );
}
