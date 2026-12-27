"use client";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import type { CvGeneratorInput } from "@/lib/validations/free-tools";

export function CvIdentitySection({
  input,
  onUpdateField,
}: {
  input: CvGeneratorInput;
  onUpdateField: <K extends keyof CvGeneratorInput>(
    field: K,
    value: CvGeneratorInput[K]
  ) => void;
}) {
  return (
    <div className="space-y-4">
      <h2 className="text-sm font-bold tracking-wide text-[#245FE5] uppercase">
        Identitas & Ringkasan
      </h2>
      <div className="grid gap-3 sm:grid-cols-2">
        <div className="space-y-1.5">
          <Label htmlFor="cv-name" className="font-semibold text-[#102651]">
            Nama Lengkap *
          </Label>
          <Input
            id="cv-name"
            placeholder="Contoh: Raka Pratama"
            value={input.fullName}
            onChange={(e) => onUpdateField("fullName", e.target.value)}
            className="h-10 rounded-xl border-[#DCE5F2] text-base"
          />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="cv-headline" className="font-semibold text-[#102651]">
            Posisi Target / Headline *
          </Label>
          <Input
            id="cv-headline"
            placeholder="Contoh: Full-Stack Web Developer"
            value={input.headline}
            onChange={(e) => onUpdateField("headline", e.target.value)}
            className="h-10 rounded-xl border-[#DCE5F2] text-base"
          />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="cv-email" className="font-semibold text-[#102651]">
            Email *
          </Label>
          <Input
            id="cv-email"
            type="email"
            placeholder="nama@email.id"
            value={input.email}
            onChange={(e) => onUpdateField("email", e.target.value)}
            className="h-10 rounded-xl border-[#DCE5F2] text-base"
          />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="cv-phone" className="font-semibold text-[#102651]">
            Nomor Telepon / WA
          </Label>
          <Input
            id="cv-phone"
            placeholder="0812-3456-7890"
            value={input.phone}
            onChange={(e) => onUpdateField("phone", e.target.value)}
            className="h-10 rounded-xl border-[#DCE5F2] text-base"
          />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="cv-location" className="font-semibold text-[#102651]">
            Domisili
          </Label>
          <Input
            id="cv-location"
            placeholder="Jakarta, Indonesia"
            value={input.location}
            onChange={(e) => onUpdateField("location", e.target.value)}
            className="h-10 rounded-xl border-[#DCE5F2] text-base"
          />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="cv-website" className="font-semibold text-[#102651]">
            LinkedIn / Portfolio (Opsional)
          </Label>
          <Input
            id="cv-website"
            placeholder="linkedin.com/in/username"
            value={input.website}
            onChange={(e) => onUpdateField("website", e.target.value)}
            className="h-10 rounded-xl border-[#DCE5F2] text-base"
          />
        </div>
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="cv-summary" className="font-semibold text-[#102651]">
          Ringkasan Profesional
        </Label>
        <Textarea
          id="cv-summary"
          rows={3}
          placeholder="Ceritakan pengalaman inti dan keunggulan utama Anda dalam 2–3 kalimat..."
          value={input.summary}
          onChange={(e) => onUpdateField("summary", e.target.value)}
          className="rounded-xl border-[#DCE5F2] text-base"
        />
      </div>
    </div>
  );
}
