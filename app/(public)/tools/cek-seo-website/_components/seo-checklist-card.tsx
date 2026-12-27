"use client";

import Link from "next/link";
import { AlertTriangle, ArrowRight, CheckCircle2, XCircle } from "lucide-react";
import { PUBLIC_ROUTES } from "@/lib/routes";
import type { SeoAuditItem } from "@/lib/seo-html-analyzer";
import { cn } from "@/lib/utils";

const STATUS_META = {
  pass: {
    label: "Baik",
    badge: "bg-emerald-100 text-emerald-800",
    iconClass: "text-emerald-600",
  },
  warn: {
    label: "Optimasi",
    badge: "bg-amber-100 text-amber-900",
    iconClass: "text-amber-600",
  },
  fail: {
    label: "Perbaiki",
    badge: "bg-rose-100 text-rose-800",
    iconClass: "text-rose-600",
  },
} as const;

export function SeoChecklistCard({ checks }: { checks: SeoAuditItem[] }) {
  return (
    <div className="rounded-2xl border border-[#DCE5F2] bg-white p-6 shadow-xs">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-bold text-[#102651]">
            Rincian Checklist & Rekomendasi Perbaikan
          </h2>
          <p className="text-sm text-[#465872]">
            Prioritaskan item berstatus Perbaiki dan Optimasi terlebih dahulu.
          </p>
        </div>
        <Link
          href={PUBLIC_ROUTES.toolDetail("generator-meta-tag")}
          className="inline-flex items-center gap-1.5 rounded-full border border-[#245FE5]/30 bg-[#E6F0FC] px-4 py-2 text-xs font-bold text-[#245FE5] hover:bg-[#245FE5] hover:text-white"
        >
          Buat Meta Tag Baru
          <ArrowRight className="size-3.5" aria-hidden="true" />
        </Link>
      </div>

      <ul className="divide-y divide-[#DCE5F2]">
        {checks.map((item) => {
          const meta = STATUS_META[item.status];
          return (
            <li
              key={item.id}
              className="flex flex-col gap-2 py-4 sm:flex-row sm:items-start sm:justify-between"
            >
              <div className="flex items-start gap-3">
                {item.status === "pass" ? (
                  <CheckCircle2
                    className={cn("mt-0.5 size-5 shrink-0", meta.iconClass)}
                    aria-hidden="true"
                  />
                ) : item.status === "warn" ? (
                  <AlertTriangle
                    className={cn("mt-0.5 size-5 shrink-0", meta.iconClass)}
                    aria-hidden="true"
                  />
                ) : (
                  <XCircle
                    className={cn("mt-0.5 size-5 shrink-0", meta.iconClass)}
                    aria-hidden="true"
                  />
                )}
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="text-sm font-bold text-[#102651]">
                      {item.label}
                    </p>
                    <span
                      className={cn(
                        "rounded-full px-2.5 py-0.5 text-[11px] font-bold",
                        meta.badge
                      )}
                    >
                      {meta.label}
                    </span>
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-[#465872]">
                    {item.recommendation}
                  </p>
                </div>
              </div>

              <span className="shrink-0 pl-8 font-mono text-xs font-semibold text-[#102651] sm:pl-4 sm:text-right">
                {item.value}
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
