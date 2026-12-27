"use client";

import { Clock, Globe, Lock, ShieldAlert } from "lucide-react";
import type { SeoAuditReport } from "@/lib/seo-html-analyzer";
import { cn } from "@/lib/utils";

export function SeoReportSummary({ report }: { report: SeoAuditReport }) {
  const scoreTone =
    report.score >= 80
      ? "bg-emerald-500/20 text-emerald-300 border-emerald-400/40"
      : report.score >= 55
        ? "bg-amber-500/20 text-amber-200 border-amber-400/40"
        : "bg-rose-500/20 text-rose-200 border-rose-400/40";

  const scoreLabel =
    report.score >= 80
      ? "Fondasi SEO Baik"
      : report.score >= 55
        ? "Perlu Optimasi"
        : "Perlu Perbaikan Prioritas";

  return (
    <div className="space-y-5">
      <div className="rounded-2xl border border-[#245FE5]/25 bg-gradient-to-br from-[#102651] to-[#1B396C] p-6 text-white">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-1.5">
            <p className="text-xs font-bold tracking-widest text-[#93C5FD] uppercase">
              Hasil Audit SEO Teknis
            </p>
            <p className="font-mono text-sm break-all text-white/90">
              {report.finalUrl}
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-1 text-xs text-white/80">
              <span className="inline-flex items-center gap-1">
                {report.isHttps ? (
                  <Lock
                    className="size-3.5 text-emerald-300"
                    aria-hidden="true"
                  />
                ) : (
                  <ShieldAlert
                    className="size-3.5 text-rose-300"
                    aria-hidden="true"
                  />
                )}
                {report.isHttps ? "HTTPS Aktif" : "Belum HTTPS"}
              </span>
              <span className="inline-flex items-center gap-1 font-mono">
                HTTP {report.statusCode}
              </span>
              <span className="inline-flex items-center gap-1 font-mono">
                <Clock className="size-3.5" aria-hidden="true" />
                {report.responseTimeMs} ms
              </span>
            </div>
          </div>

          <div
            className={cn(
              "flex flex-col items-center rounded-2xl border px-6 py-3 text-center",
              scoreTone
            )}
          >
            <span className="font-mono text-3xl font-extrabold">
              {report.score}
              <span className="text-base font-normal opacity-80">/100</span>
            </span>
            <span className="mt-0.5 text-xs font-bold">{scoreLabel}</span>
          </div>
        </div>

        <div className="mt-5 grid grid-cols-2 gap-3 border-t border-white/15 pt-4 text-xs sm:grid-cols-4">
          <StatTile
            label="Heading (H1 / H2 / H3)"
            value={`${report.h1Count} / ${report.h2Count} / ${report.h3Count}`}
          />
          <StatTile
            label="Gambar Tanpa Alt"
            value={`${report.imagesMissingAlt} dari ${report.totalImages}`}
          />
          <StatTile label="Skema JSON-LD" value={`${report.jsonLdCount}`} />
          <StatTile label="Bahasa HTML" value={report.lang || "Belum diatur"} />
        </div>
      </div>

      <div className="grid gap-5 lg:grid-cols-2">
        <div className="rounded-2xl border border-[#DCE5F2] bg-white p-5">
          <p className="mb-3 text-xs font-bold tracking-wide text-[#465872] uppercase">
            Simulasi Tampilan di Google
          </p>
          <div className="rounded-xl border border-[#DCE5F2] bg-[#F8FAFC] p-4">
            <p className="flex items-center gap-1.5 text-xs text-slate-600">
              <Globe className="size-3.5" aria-hidden="true" />
              <span className="truncate">{report.finalUrl}</span>
            </p>
            <p className="mt-1 text-base font-semibold text-[#1a0dab]">
              {report.title || "(Tag <title> belum diatur)"}
            </p>
            <p className="mt-1 text-xs leading-relaxed text-slate-600">
              {report.description ||
                "Meta description belum ditemukan. Google akan mengambil cuplikan teks acak dari isi halaman."}
            </p>
          </div>
        </div>

        <div className="rounded-2xl border border-[#DCE5F2] bg-white p-5">
          <p className="mb-3 text-xs font-bold tracking-wide text-[#465872] uppercase">
            Simulasi Kartu Share (WhatsApp / LinkedIn)
          </p>
          <div className="overflow-hidden rounded-xl border border-[#DCE5F2] bg-[#F8FAFC]">
            {report.ogImage ? (
              <div className="flex h-32 items-center justify-center bg-slate-100 text-xs text-[#465872]">
                <span className="truncate px-4 font-mono text-[11px]">
                  og:image terdeteksi ({report.ogImage})
                </span>
              </div>
            ) : (
              <div className="flex h-24 items-center justify-center bg-slate-100 text-xs text-slate-500">
                og:image belum terpasang
              </div>
            )}
            <div className="p-3.5">
              <p className="text-[11px] font-semibold tracking-wide text-slate-500 uppercase">
                {report.hostname}
              </p>
              <p className="mt-0.5 text-sm font-bold text-[#102651]">
                {report.ogTitle || report.title || "(Judul belum diatur)"}
              </p>
              <p className="mt-0.5 line-clamp-2 text-xs text-[#465872]">
                {report.ogDescription ||
                  report.description ||
                  "Deskripsi OpenGraph belum diatur."}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function StatTile({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl bg-white/10 px-3 py-2.5">
      <p className="text-[11px] text-white/70">{label}</p>
      <p className="mt-0.5 font-mono text-sm font-bold text-white">{value}</p>
    </div>
  );
}
