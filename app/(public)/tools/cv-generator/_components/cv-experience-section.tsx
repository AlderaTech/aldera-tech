"use client";

import { Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import type { CvGeneratorInput } from "@/lib/validations/free-tools";

type CvExperienceSectionProps = {
  experiences: CvGeneratorInput["experiences"];
  educations: CvGeneratorInput["educations"];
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
};

export function CvExperienceSection({
  experiences,
  educations,
  onAddExperience,
  onUpdateExperience,
  onRemoveExperience,
  onAddEducation,
  onUpdateEducation,
  onRemoveEducation,
}: CvExperienceSectionProps) {
  return (
    <>
      <div className="space-y-3 border-t border-[#DCE5F2] pt-5">
        <div className="flex items-center justify-between gap-2">
          <h2 className="text-sm font-bold tracking-wide text-[#245FE5] uppercase">
            Pengalaman Kerja
          </h2>
          <Button
            type="button"
            size="sm"
            variant="outline"
            onClick={onAddExperience}
            className="cursor-pointer rounded-full border-[#245FE5]/40 text-[#245FE5]"
          >
            <Plus className="size-3.5" aria-hidden="true" />
            Tambah Pengalaman
          </Button>
        </div>

        <div className="space-y-3">
          {experiences.map((exp, idx) => (
            <div
              key={exp.id}
              className="space-y-2.5 rounded-xl border border-[#DCE5F2] bg-[#F5F8FD] p-4"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold text-[#465872]">
                  Pengalaman #{idx + 1}
                </span>
                <button
                  type="button"
                  onClick={() => onRemoveExperience(exp.id)}
                  aria-label={`Hapus pengalaman ${idx + 1}`}
                  className="inline-flex cursor-pointer items-center gap-1 text-xs font-semibold text-rose-700 hover:underline"
                >
                  <Trash2 className="size-3.5" aria-hidden="true" />
                  Hapus
                </button>
              </div>
              <div className="grid gap-2 sm:grid-cols-2">
                <Input
                  aria-label={`Jabatan pengalaman ${idx + 1}`}
                  placeholder="Jabatan / posisi (contoh: Frontend Engineer)"
                  value={exp.role}
                  onChange={(e) =>
                    onUpdateExperience(exp.id, { role: e.target.value })
                  }
                  className="h-10 rounded-lg border-[#DCE5F2] bg-white text-base"
                />
                <Input
                  aria-label={`Perusahaan pengalaman ${idx + 1}`}
                  placeholder="Nama perusahaan"
                  value={exp.company}
                  onChange={(e) =>
                    onUpdateExperience(exp.id, { company: e.target.value })
                  }
                  className="h-10 rounded-lg border-[#DCE5F2] bg-white text-base"
                />
                <Input
                  aria-label={`Lokasi pengalaman ${idx + 1}`}
                  placeholder="Kota / Remote"
                  value={exp.location}
                  onChange={(e) =>
                    onUpdateExperience(exp.id, { location: e.target.value })
                  }
                  className="h-10 rounded-lg border-[#DCE5F2] bg-white text-base"
                />
                <Input
                  aria-label={`Periode pengalaman ${idx + 1}`}
                  placeholder="Contoh: Jan 2024 – Sekarang"
                  value={exp.period}
                  onChange={(e) =>
                    onUpdateExperience(exp.id, { period: e.target.value })
                  }
                  className="h-10 rounded-lg border-[#DCE5F2] bg-white text-base"
                />
              </div>
              <Textarea
                aria-label={`Pencapaian pengalaman ${idx + 1}`}
                rows={3}
                placeholder="Tulis 1 pencapaian per baris (gunakan angka/dampak nyata)..."
                value={exp.highlights}
                onChange={(e) =>
                  onUpdateExperience(exp.id, { highlights: e.target.value })
                }
                className="rounded-lg border-[#DCE5F2] bg-white text-base"
              />
            </div>
          ))}
        </div>
      </div>

      <div className="space-y-3 border-t border-[#DCE5F2] pt-5">
        <div className="flex items-center justify-between gap-2">
          <h2 className="text-sm font-bold tracking-wide text-[#245FE5] uppercase">
            Pendidikan
          </h2>
          <Button
            type="button"
            size="sm"
            variant="outline"
            onClick={onAddEducation}
            className="cursor-pointer rounded-full border-[#245FE5]/40 text-[#245FE5]"
          >
            <Plus className="size-3.5" aria-hidden="true" />
            Tambah Pendidikan
          </Button>
        </div>

        <div className="space-y-3">
          {educations.map((edu, idx) => (
            <div
              key={edu.id}
              className="space-y-2.5 rounded-xl border border-[#DCE5F2] bg-[#F5F8FD] p-4"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold text-[#465872]">
                  Pendidikan #{idx + 1}
                </span>
                <button
                  type="button"
                  onClick={() => onRemoveEducation(edu.id)}
                  aria-label={`Hapus pendidikan ${idx + 1}`}
                  className="inline-flex cursor-pointer items-center gap-1 text-xs font-semibold text-rose-700 hover:underline"
                >
                  <Trash2 className="size-3.5" aria-hidden="true" />
                  Hapus
                </button>
              </div>
              <div className="grid gap-2 sm:grid-cols-2">
                <Input
                  aria-label={`Institusi pendidikan ${idx + 1}`}
                  placeholder="Nama universitas / sekolah"
                  value={edu.institution}
                  onChange={(e) =>
                    onUpdateEducation(edu.id, { institution: e.target.value })
                  }
                  className="h-10 rounded-lg border-[#DCE5F2] bg-white text-base"
                />
                <Input
                  aria-label={`Jurusan pendidikan ${idx + 1}`}
                  placeholder="Gelar & jurusan (contoh: S1 Informatika)"
                  value={edu.degree}
                  onChange={(e) =>
                    onUpdateEducation(edu.id, { degree: e.target.value })
                  }
                  className="h-10 rounded-lg border-[#DCE5F2] bg-white text-base"
                />
                <Input
                  aria-label={`Periode pendidikan ${idx + 1}`}
                  placeholder="Contoh: 2018 – 2022"
                  value={edu.period}
                  onChange={(e) =>
                    onUpdateEducation(edu.id, { period: e.target.value })
                  }
                  className="h-10 rounded-lg border-[#DCE5F2] bg-white text-base"
                />
                <Input
                  aria-label={`Catatan pendidikan ${idx + 1}`}
                  placeholder="IPK / predikat (opsional)"
                  value={edu.note}
                  onChange={(e) =>
                    onUpdateEducation(edu.id, { note: e.target.value })
                  }
                  className="h-10 rounded-lg border-[#DCE5F2] bg-white text-base"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
