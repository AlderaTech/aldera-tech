"use client";

import { RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import type { MetaTagGeneratorInput } from "@/lib/validations/free-tools";
import { getLengthHint } from "../_utils/meta-tag-builder";

type MetaTagFormPanelProps = {
  input: MetaTagGeneratorInput;
  onUpdateField: <K extends keyof MetaTagGeneratorInput>(
    field: K,
    value: MetaTagGeneratorInput[K]
  ) => void;
  onReset: () => void;
};

export function MetaTagFormPanel({
  input,
  onUpdateField,
  onReset,
}: MetaTagFormPanelProps) {
  const titleHint = getLengthHint(input.title.trim().length, 30, 60);
  const descHint = getLengthHint(input.description.trim().length, 110, 160);

  return (
    <div className="space-y-5 rounded-2xl border border-[#DCE5F2] bg-white p-6 shadow-xs sm:p-7">
      <div className="flex items-center justify-between gap-2">
        <div>
          <h2 className="text-lg font-bold text-[#102651]">
            1. Isi Informasi Halaman
          </h2>
          <p className="text-sm text-[#465872]">
            Pratinjau Google, kartu share, dan kode langsung diperbarui
            otomatis.
          </p>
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

      <div className="space-y-1.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Label htmlFor="mt-title" className="font-semibold text-[#102651]">
            Judul Halaman (&lt;title&gt;) *
          </Label>
          <LengthBadge
            count={input.title.trim().length}
            status={titleHint.status}
            label={titleHint.label}
          />
        </div>
        <Input
          id="mt-title"
          maxLength={160}
          placeholder="Judul utama halaman (30–60 karakter)"
          value={input.title}
          onChange={(e) => onUpdateField("title", e.target.value)}
          className="h-11 rounded-xl border-[#DCE5F2] text-base"
        />
      </div>

      <div className="space-y-1.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Label htmlFor="mt-desc" className="font-semibold text-[#102651]">
            Meta Description *
          </Label>
          <LengthBadge
            count={input.description.trim().length}
            status={descHint.status}
            label={descHint.label}
          />
        </div>
        <Textarea
          id="mt-desc"
          rows={3}
          maxLength={320}
          placeholder="Ringkasan menarik yang muncul di hasil pencarian Google (110–160 karakter)"
          value={input.description}
          onChange={(e) => onUpdateField("description", e.target.value)}
          className="rounded-xl border-[#DCE5F2] text-base"
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <Label htmlFor="mt-site" className="font-semibold text-[#102651]">
            Nama Situs / Brand
          </Label>
          <Input
            id="mt-site"
            value={input.siteName}
            placeholder="Aldera Tech"
            onChange={(e) => onUpdateField("siteName", e.target.value)}
            className="h-10 rounded-xl border-[#DCE5F2] text-base"
          />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="mt-url" className="font-semibold text-[#102651]">
            URL Kanonis Halaman
          </Label>
          <Input
            id="mt-url"
            type="url"
            value={input.canonicalUrl}
            placeholder="https://bisnisanda.id"
            onChange={(e) => onUpdateField("canonicalUrl", e.target.value)}
            className="h-10 rounded-xl border-[#DCE5F2] text-base"
          />
        </div>
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="mt-og-img" className="font-semibold text-[#102651]">
          URL Gambar OpenGraph (1200×630 px, Opsional)
        </Label>
        <Input
          id="mt-og-img"
          type="url"
          value={input.ogImageUrl}
          placeholder="https://bisnisanda.id/og-image.jpg"
          onChange={(e) => onUpdateField("ogImageUrl", e.target.value)}
          className="h-10 rounded-xl border-[#DCE5F2] text-base"
        />
      </div>

      <div className="grid gap-4 border-t border-[#DCE5F2] pt-4 sm:grid-cols-2">
        <OptionGroup
          label="Tipe Konten (og:type)"
          value={input.ogType}
          options={[
            { value: "website", label: "Website" },
            { value: "article", label: "Artikel / Blog" },
          ]}
          onChange={(v) => onUpdateField("ogType", v)}
        />
        <OptionGroup
          label="Kartu Twitter / X"
          value={input.twitterCard}
          options={[
            { value: "summary_large_image", label: "Gambar Besar" },
            { value: "summary", label: "Ringkas" },
          ]}
          onChange={(v) => onUpdateField("twitterCard", v)}
        />
        <OptionGroup
          label="Pengindeksan Robots"
          value={input.robots}
          options={[
            { value: "index, follow", label: "Index & Follow" },
            { value: "noindex, nofollow", label: "Noindex" },
          ]}
          onChange={(v) => onUpdateField("robots", v)}
        />
        <OptionGroup
          label="Bahasa (og:locale)"
          value={input.locale}
          options={[
            { value: "id_ID", label: "Indonesia (id_ID)" },
            { value: "en_US", label: "English (en_US)" },
          ]}
          onChange={(v) => onUpdateField("locale", v)}
        />
      </div>
    </div>
  );
}

function LengthBadge({
  count,
  status,
  label,
}: {
  count: number;
  status: "short" | "good" | "long";
  label: string;
}) {
  return (
    <span
      className={cn(
        "rounded-full px-2.5 py-0.5 font-mono text-[11px] font-bold",
        status === "good"
          ? "bg-emerald-100 text-emerald-800"
          : status === "long"
            ? "bg-amber-100 text-amber-900"
            : "bg-slate-100 text-slate-700"
      )}
    >
      {count} kar · {label}
    </span>
  );
}

function OptionGroup<T extends string>({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: T;
  options: Array<{ value: T; label: string }>;
  onChange: (value: T) => void;
}) {
  return (
    <div className="space-y-2">
      <p className="text-xs font-bold tracking-wide text-[#465872] uppercase">
        {label}
      </p>
      <div className="flex flex-wrap gap-1.5">
        {options.map((opt) => (
          <button
            key={opt.value}
            type="button"
            aria-pressed={value === opt.value}
            onClick={() => onChange(opt.value)}
            className={cn(
              "cursor-pointer rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors",
              value === opt.value
                ? "border-[#245FE5] bg-[#245FE5] text-white"
                : "border-[#DCE5F2] bg-[#F5F8FD] text-[#102651] hover:border-[#245FE5]"
            )}
          >
            {opt.label}
          </button>
        ))}
      </div>
    </div>
  );
}
