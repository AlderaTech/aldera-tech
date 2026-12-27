import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import type { ToolCtaConfig } from "../_data/tools-registry";
import styles from "./tools.module.css";

export function ToolCtaBanner({ cta }: { cta: ToolCtaConfig }) {
  return (
    <section
      className={cn(styles.ctaBanner, "p-7 sm:p-10")}
      aria-labelledby="tool-cta-heading"
    >
      <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
        <div className="max-w-2xl space-y-2.5">
          <p className="text-xs font-bold tracking-widest text-[#93C5FD] uppercase">
            {cta.eyebrow}
          </p>
          <h2
            id="tool-cta-heading"
            className="text-2xl font-bold tracking-tight text-white sm:text-3xl"
          >
            {cta.title}
          </h2>
          <p className="text-sm leading-relaxed text-white/80 sm:text-base">
            {cta.description}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 lg:shrink-0">
          <Link
            href={cta.primaryHref}
            className="inline-flex min-h-12 cursor-pointer items-center justify-center gap-2 rounded-full bg-white px-6 text-sm font-bold text-[#102651] transition-colors hover:bg-[#E6F0FC]"
          >
            {cta.primaryLabel}
            <ArrowUpRight className="size-4" aria-hidden="true" />
          </Link>
          <Link
            href={cta.secondaryHref}
            className="inline-flex min-h-12 cursor-pointer items-center justify-center rounded-full border border-white/25 px-6 text-sm font-semibold text-white transition-colors hover:border-white hover:bg-white/10"
          >
            {cta.secondaryLabel}
          </Link>
        </div>
      </div>
    </section>
  );
}
