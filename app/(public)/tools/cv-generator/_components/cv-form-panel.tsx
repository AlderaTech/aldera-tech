"use client";

import { History, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import type { CvGeneratorInput } from "@/lib/validations/free-tools";
import { CvExperienceSection } from "./cv-experience-section";
import { CvIdentitySection } from "./cv-identity-section";

type CvFormPanelProps = {
  input: CvGeneratorInput;
  formError: string | null;
  hasSavedDraft: boolean;
  onUpdateField: <K extends keyof CvGeneratorInput>(
    field: K,
    value: CvGeneratorInput[K]
  ) => void;
  onAddExperience: () => void;
  onUpdateExperience: (
    id: string,
    patch: Partial<CvGeneratorInput["experiences"][number]>
  ) => void;
  onRemoveExperience: (id: string) => void;
  onAddEducation: () => void;
  onUpdateEducation: (
    id: string,
    patch: Partial<CvGeneratorInput["educations"][number]>
  ) => void;
  onRemoveEducation: (id: string) => void;
  onLoadDraft: () => void;
  onDismissDraft: () => void;
  onReset: () => void;
};

export function CvFormPanel({
  input,
  formError,
  hasSavedDraft,
  onUpdateField,
  onAddExperience,
  onUpdateExperience,
  onRemoveExperience,
  onAddEducation,
  onUpdateEducation,
  onRemoveEducation,
  onLoadDraft,
  onDismissDraft,
  onReset,
}: CvFormPanelProps) {
  return (
    <div className="space-y-6 rounded-2xl border border-[#DCE5F2] bg-white p-6 shadow-xs sm:p-7">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex rounded-full border border-[#DCE5F2] bg-[#F5F8FD] p-1">
          {(
            [
              { id: "ats_classic", label: "Klasik ATS" },
              { id: "modern_navy", label: "Modern Navy" },
            ] as const
          ).map((tpl) => (
            <button
              key={tpl.id}
              type="button"
              aria-pressed={input.template === tpl.id}
              onClick={() => onUpdateField("template", tpl.id)}
              className={cn(
                "cursor-pointer rounded-full px-4 py-1.5 text-xs font-bold transition-colors",
                input.template === tpl.id
                  ? "bg-[#245FE5] text-white"
                  : "text-[#465872] hover:text-[#102651]"
              )}
            >
              {tpl.label}
            </button>
          ))}
        </div>

        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={onReset}
          className="cursor-pointer rounded-full border-[#DCE5F2] text-[#102651]"
        >
          <RotateCcw className="size-3.5" aria-hidden="true" />
          Reset
        </Button>
      </div>

      {hasSavedDraft && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#245FE5]/30 bg-[#E6F0FC] px-4 py-3 text-xs text-[#102651]">
          <span className="inline-flex items-center gap-2 font-semibold">
            <History className="size-4 text-[#245FE5]" aria-hidden="true" />
            Draf CV sebelumnya tersimpan di browser Anda.
          </span>
          <div className="flex gap-2">
            <Button
              type="button"
              size="sm"
              onClick={onLoadDraft}
              className="h-8 cursor-pointer rounded-full bg-[#245FE5] px-3 text-xs text-white"
            >
              Muat Draf
            </Button>
            <Button
              type="button"
              size="sm"
              variant="ghost"
              onClick={onDismissDraft}
              className="h-8 cursor-pointer rounded-full text-xs text-[#465872]"
            >
              Abaikan
            </Button>
          </div>
        </div>
      )}

      {formError && (
        <p
          role="alert"
          className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-medium text-rose-800"
        >
          {formError}
        </p>
      )}

      <CvIdentitySection input={input} onUpdateField={onUpdateField} />

      <CvExperienceSection
        experiences={input.experiences}
        educations={input.educations}
        onAddExperience={onAddExperience}
        onUpdateExperience={onUpdateExperience}
        onRemoveExperience={onRemoveExperience}
        onAddEducation={onAddEducation}
        onUpdateEducation={onUpdateEducation}
        onRemoveEducation={onRemoveEducation}
      />

      <div className="grid gap-4 border-t border-[#DCE5F2] pt-5 sm:grid-cols-2">
        <div className="space-y-1.5">
          <Label htmlFor="cv-skills" className="font-semibold text-[#102651]">
            Keahlian (pisahkan dengan koma)
          </Label>
          <Textarea
            id="cv-skills"
            rows={3}
            placeholder="Contoh: TypeScript, React, Next.js, SQL, Manajemen Proyek"
            value={input.skillsText}
            onChange={(e) => onUpdateField("skillsText", e.target.value)}
            className="rounded-xl border-[#DCE5F2] text-base"
          />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="cv-langs" className="font-semibold text-[#102651]">
            Bahasa & Sertifikasi (Opsional)
          </Label>
          <Textarea
            id="cv-langs"
            rows={3}
            placeholder="Contoh: Bahasa Indonesia (Aktif), Bahasa Inggris (Profesional)"
            value={input.languagesText}
            onChange={(e) => onUpdateField("languagesText", e.target.value)}
            className="rounded-xl border-[#DCE5F2] text-base"
          />
        </div>
      </div>
    </div>
  );
}
