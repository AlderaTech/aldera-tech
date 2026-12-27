import Link from "next/link";
import { ArrowLeft, Wrench } from "lucide-react";
import type { ToolSourceAttribution } from "@/app/(public)/tools/_data/tool-attribution";

export function ToolSourceBanner({
  source,
}: {
  source: ToolSourceAttribution;
}) {
  return (
    <div
      role="status"
      className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#245FE5]/25 bg-[#E6F0FC]/80 px-5 py-4 text-sm text-[#102651]"
    >
      <div className="flex items-start gap-3">
        <span className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-xl bg-[#245FE5] text-white">
          <Wrench className="size-4" aria-hidden="true" />
        </span>
        <div>
          <p className="text-xs font-bold tracking-wide text-[#245FE5] uppercase">
            Dari Tools Gratis · {source.label}
          </p>
          <p className="mt-0.5 text-xs leading-relaxed text-[#465872] sm:text-sm">
            {source.calculatorContext}
          </p>
        </div>
      </div>

      <Link
        href={source.toolHref}
        className="inline-flex items-center gap-1.5 rounded-full border border-[#245FE5]/30 bg-white px-3.5 py-1.5 text-xs font-bold text-[#245FE5] hover:bg-[#245FE5] hover:text-white"
      >
        <ArrowLeft className="size-3.5" aria-hidden="true" />
        Kembali ke Tool
      </Link>
    </div>
  );
}
