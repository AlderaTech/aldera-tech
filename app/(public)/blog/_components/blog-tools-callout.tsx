import Link from "next/link";
import { ArrowRight, ArrowUpRight, Wrench } from "lucide-react";
import { PUBLIC_ROUTES } from "@/lib/routes";
import { ToolIcon } from "../../tools/_components/tool-icon";
import {
  getFeaturedTools,
  getFreeTools,
} from "../../tools/_data/tools-registry";

export function BlogToolsCallout() {
  const popularTools = getFeaturedTools(4);
  const totalCount = getFreeTools().length;

  return (
    <aside
      aria-labelledby="blog-tools-callout-heading"
      className="mt-14 rounded-3xl border border-[#DCE5F2] bg-[#F5F8FD] p-6 sm:p-8"
    >
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div className="max-w-2xl">
          <p className="inline-flex items-center gap-1.5 text-xs font-bold tracking-widest text-[#245FE5] uppercase">
            <Wrench className="size-3.5" aria-hidden="true" />
            Tools Gratis Aldera Tech
          </p>
          <h2
            id="blog-tools-callout-heading"
            className="mt-1.5 text-2xl font-bold tracking-tight text-[#102651]"
          >
            Praktikkan langsung dengan {totalCount} alat gratis di browser
          </h2>
          <p className="mt-1.5 text-sm leading-relaxed text-[#465872]">
            Tanpa login dan tanpa watermark—mulai dari hapus latar foto AI,
            hitung margin jualan, hingga audit SEO website bisnis Anda.
          </p>
        </div>

        <Link
          href={PUBLIC_ROUTES.tools}
          className="inline-flex min-h-11 shrink-0 items-center justify-center gap-1.5 rounded-full bg-[#245FE5] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#174DC7]"
        >
          Lihat Semua {totalCount} Tools
          <ArrowUpRight className="size-4" aria-hidden="true" />
        </Link>
      </div>

      <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {popularTools.map((tool) => (
          <Link
            key={tool.slug}
            href={PUBLIC_ROUTES.toolDetail(tool.slug)}
            className="group flex items-center justify-between gap-3 rounded-2xl border border-[#DCE5F2] bg-white px-4 py-3.5 transition-colors hover:border-[#245FE5]"
          >
            <div className="flex min-w-0 items-center gap-3">
              <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-[#E6F0FC] text-[#245FE5] transition-colors group-hover:bg-[#245FE5] group-hover:text-white">
                <ToolIcon name={tool.iconName} className="size-4" />
              </span>
              <div className="min-w-0">
                <p className="truncate text-sm font-bold text-[#102651] group-hover:text-[#245FE5]">
                  {tool.shortTitle}
                </p>
                <p className="truncate text-xs text-[#465872]">{tool.badge}</p>
              </div>
            </div>
            <ArrowRight
              className="size-4 shrink-0 text-[#465872] transition-transform group-hover:translate-x-0.5 group-hover:text-[#245FE5] motion-reduce:transform-none"
              aria-hidden="true"
            />
          </Link>
        ))}
      </div>
    </aside>
  );
}
