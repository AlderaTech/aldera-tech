import Link from "next/link";
import { ArrowRight, ShieldCheck } from "lucide-react";
import { PUBLIC_ROUTES } from "@/lib/routes";
import { cn } from "@/lib/utils";
import shared from "../../_components/studio.module.css";
import {
  getCategoryLabel,
  type FreeToolDefinition,
} from "../_data/tools-registry";
import { ToolIcon } from "./tool-icon";

export function ToolCard({ tool }: { tool: FreeToolDefinition }) {
  return (
    <Link
      href={PUBLIC_ROUTES.toolDetail(tool.slug)}
      className={cn(
        shared.bentoCard,
        "group flex h-full cursor-pointer flex-col justify-between rounded-2xl border border-[#DCE5F2] bg-white p-6 transition-colors hover:border-[#245FE5] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#245FE5]"
      )}
    >
      <div>
        <div className="mb-5 flex items-start justify-between gap-3">
          <div className="flex size-12 items-center justify-center rounded-2xl bg-[#E6F0FC] text-[#245FE5] transition-colors group-hover:bg-[#245FE5] group-hover:text-white">
            <ToolIcon name={tool.iconName} className="size-6" />
          </div>
          <div className="flex flex-wrap justify-end gap-1.5">
            <span className="rounded-full border border-[#DCE5F2] bg-[#F5F8FD] px-2.5 py-1 text-[11px] font-semibold text-[#465872]">
              {getCategoryLabel(tool.category)}
            </span>
          </div>
        </div>

        <p className="mb-1.5 text-[11px] font-bold tracking-wider text-[#245FE5] uppercase">
          {tool.badge}
        </p>
        <h3 className="text-lg font-bold tracking-tight text-[#102651] transition-colors group-hover:text-[#245FE5]">
          {tool.title}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-[#465872]">
          {tool.tagline}
        </p>
      </div>

      <div className="mt-6 border-t border-[#DCE5F2] pt-4">
        <div className="flex items-center justify-between gap-3">
          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#465872]">
            <ShieldCheck
              className="size-3.5 text-[#245FE5]"
              aria-hidden="true"
            />
            Gratis · Tanpa login
          </span>
          <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#245FE5]">
            Buka Tool
            <ArrowRight
              className="size-4 transition-transform group-hover:translate-x-1 motion-reduce:transform-none"
              aria-hidden="true"
            />
          </span>
        </div>
      </div>
    </Link>
  );
}
