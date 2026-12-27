"use client";

import { Download, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { CvGeneratorInput } from "@/lib/validations/free-tools";
import { parseBulletLines, parseSkillList } from "../_utils/cv-builder";

type CvPreviewPanelProps = {
  input: CvGeneratorInput;
  isGenerating: boolean;
  onDownloadPdf: () => void;
};

export function CvPreviewPanel({
  input,
  isGenerating,
  onDownloadPdf,
}: CvPreviewPanelProps) {
  const isModern = input.template === "modern_navy";
  const skills = parseSkillList(input.skillsText);
  const contactParts = [
    input.email,
    input.phone,
    input.location,
    input.website,
  ].filter(Boolean);

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-3 rounded-2xl border border-[#245FE5]/25 bg-[#102651] p-4 text-white">
        <div>
          <p className="text-xs text-white/75">Format Ekspor</p>
          <p className="text-base font-bold">
            PDF A4 · {isModern ? "Modern Navy" : "Klasik ATS"}
          </p>
        </div>
        <Button
          type="button"
          onClick={onDownloadPdf}
          disabled={isGenerating}
          className="h-11 cursor-pointer rounded-full bg-[#245FE5] px-5 text-sm font-bold text-white hover:bg-[#174DC7]"
        >
          {isGenerating ? (
            <>
              <Loader2 className="size-4 animate-spin" aria-hidden="true" />
              Membuat PDF...
            </>
          ) : (
            <>
              <Download className="size-4" aria-hidden="true" />
              Unduh CV PDF
            </>
          )}
        </Button>
      </div>

      <article
        aria-label="Pratinjau CV ATS"
        className="space-y-4 rounded-2xl border border-[#DCE5F2] bg-white p-6 text-xs leading-relaxed text-slate-900 shadow-sm sm:p-7"
      >
        <header
          className={cn(
            isModern
              ? "rounded-xl bg-[#102651] p-4 text-white"
              : "border-b-2 border-slate-900 pb-3"
          )}
        >
          <p className="text-xl font-extrabold tracking-tight">
            {input.fullName || "Nama Lengkap Anda"}
          </p>
          <p
            className={cn(
              "mt-0.5 text-sm font-semibold",
              isModern ? "text-[#93C5FD]" : "text-slate-700"
            )}
          >
            {input.headline || "Posisi Target"}
          </p>
          {contactParts.length > 0 && (
            <p
              className={cn(
                "mt-2 text-[11px]",
                isModern ? "text-slate-200" : "text-slate-600"
              )}
            >
              {contactParts.join("  |  ")}
            </p>
          )}
        </header>

        {input.summary && (
          <section className="space-y-1">
            <h3
              className={cn(
                "border-b pb-1 text-[11px] font-bold tracking-wider uppercase",
                isModern
                  ? "border-[#DCE5F2] text-[#245FE5]"
                  : "border-slate-300 text-slate-900"
              )}
            >
              Ringkasan Profesional
            </h3>
            <p className="text-slate-700">{input.summary}</p>
          </section>
        )}

        {input.experiences.some((e) => e.role || e.company) && (
          <section className="space-y-2.5">
            <h3
              className={cn(
                "border-b pb-1 text-[11px] font-bold tracking-wider uppercase",
                isModern
                  ? "border-[#DCE5F2] text-[#245FE5]"
                  : "border-slate-300 text-slate-900"
              )}
            >
              Pengalaman Kerja
            </h3>
            {input.experiences
              .filter((e) => e.role || e.company)
              .map((exp) => {
                const bullets = parseBulletLines(exp.highlights);
                return (
                  <div key={exp.id} className="space-y-0.5">
                    <div className="flex flex-wrap justify-between gap-2">
                      <p className="font-bold text-slate-900">
                        {exp.role || "-"}
                      </p>
                      <span className="text-[11px] text-slate-500">
                        {exp.period}
                      </span>
                    </div>
                    <p className="text-[11px] font-medium text-slate-600">
                      {[exp.company, exp.location].filter(Boolean).join(" · ")}
                    </p>
                    {bullets.length > 0 && (
                      <ul className="mt-1 list-disc space-y-0.5 pl-4 text-slate-700">
                        {bullets.map((line, i) => (
                          <li key={`${exp.id}-p-${i}`}>{line}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                );
              })}
          </section>
        )}

        {input.educations.some((e) => e.institution || e.degree) && (
          <section className="space-y-2">
            <h3
              className={cn(
                "border-b pb-1 text-[11px] font-bold tracking-wider uppercase",
                isModern
                  ? "border-[#DCE5F2] text-[#245FE5]"
                  : "border-slate-300 text-slate-900"
              )}
            >
              Pendidikan
            </h3>
            {input.educations
              .filter((e) => e.institution || e.degree)
              .map((edu) => (
                <div key={edu.id}>
                  <div className="flex flex-wrap justify-between gap-2">
                    <p className="font-bold text-slate-900">
                      {edu.institution || "-"}
                    </p>
                    <span className="text-[11px] text-slate-500">
                      {edu.period}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-600">
                    {[edu.degree, edu.note].filter(Boolean).join(" · ")}
                  </p>
                </div>
              ))}
          </section>
        )}

        {skills.length > 0 && (
          <section className="space-y-1">
            <h3
              className={cn(
                "border-b pb-1 text-[11px] font-bold tracking-wider uppercase",
                isModern
                  ? "border-[#DCE5F2] text-[#245FE5]"
                  : "border-slate-300 text-slate-900"
              )}
            >
              Keahlian
            </h3>
            <p className="text-slate-700">{skills.join(" • ")}</p>
          </section>
        )}

        {input.languagesText.trim() && (
          <section className="space-y-1">
            <h3
              className={cn(
                "border-b pb-1 text-[11px] font-bold tracking-wider uppercase",
                isModern
                  ? "border-[#DCE5F2] text-[#245FE5]"
                  : "border-slate-300 text-slate-900"
              )}
            >
              Bahasa & Sertifikasi
            </h3>
            <p className="text-slate-700">{input.languagesText.trim()}</p>
          </section>
        )}
      </article>
    </div>
  );
}
