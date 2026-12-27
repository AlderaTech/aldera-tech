"use client";

import { Link2, MessageCircle, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import type { WaQrInput } from "@/lib/validations/free-tools";
import {
  QR_COLOR_PRESETS,
  QR_SIZE_OPTIONS,
  WA_MESSAGE_TEMPLATES,
  type TargetLinkResult,
} from "../_utils/whatsapp-link";

type WaQrFormPanelProps = {
  input: WaQrInput;
  linkResult: TargetLinkResult;
  onUpdateField: <K extends keyof WaQrInput>(
    field: K,
    value: WaQrInput[K]
  ) => void;
  onApplyTemplate: (message: string) => void;
  onReset: () => void;
};

export function WaQrFormPanel({
  input,
  linkResult,
  onUpdateField,
  onApplyTemplate,
  onReset,
}: WaQrFormPanelProps) {
  return (
    <div className="space-y-6 rounded-2xl border border-[#DCE5F2] bg-white p-6 shadow-xs sm:p-7">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex rounded-full border border-[#DCE5F2] bg-[#F5F8FD] p-1">
          <button
            type="button"
            aria-pressed={input.mode === "whatsapp"}
            onClick={() => onUpdateField("mode", "whatsapp")}
            className={cn(
              "inline-flex cursor-pointer items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-bold transition-colors",
              input.mode === "whatsapp"
                ? "bg-[#245FE5] text-white"
                : "text-[#465872] hover:text-[#102651]"
            )}
          >
            <MessageCircle className="size-3.5" aria-hidden="true" />
            Link WhatsApp + QR
          </button>
          <button
            type="button"
            aria-pressed={input.mode === "url"}
            onClick={() => onUpdateField("mode", "url")}
            className={cn(
              "inline-flex cursor-pointer items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-bold transition-colors",
              input.mode === "url"
                ? "bg-[#245FE5] text-white"
                : "text-[#465872] hover:text-[#102651]"
            )}
          >
            <Link2 className="size-3.5" aria-hidden="true" />
            QR URL / Katalog
          </button>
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

      {input.mode === "whatsapp" ? (
        <div className="space-y-5">
          <div className="space-y-1.5">
            <Label htmlFor="wa-phone" className="font-semibold text-[#102651]">
              Nomor WhatsApp Bisnis *
            </Label>
            <Input
              id="wa-phone"
              type="tel"
              placeholder="Contoh: 0812-3456-7890 atau 6281234567890"
              value={input.phone}
              onChange={(e) => onUpdateField("phone", e.target.value)}
              className="h-11 rounded-xl border-[#DCE5F2] text-base"
            />
            {linkResult.ok && linkResult.normalizedPhone && (
              <p className="text-xs text-emerald-700">
                Format internasional aktif:{" "}
                <span className="font-mono font-semibold">
                  +{linkResult.normalizedPhone}
                </span>
              </p>
            )}
          </div>

          <div className="space-y-2">
            <p className="text-xs font-semibold tracking-wide text-[#465872] uppercase">
              Template Pesan Cepat
            </p>
            <div className="flex flex-wrap gap-2">
              {WA_MESSAGE_TEMPLATES.map((tpl) => (
                <button
                  key={tpl.id}
                  type="button"
                  onClick={() => onApplyTemplate(tpl.message)}
                  className="cursor-pointer rounded-full border border-[#DCE5F2] bg-[#F5F8FD] px-3.5 py-1.5 text-xs font-semibold text-[#102651] transition-colors hover:border-[#245FE5] hover:text-[#245FE5]"
                >
                  {tpl.label}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <Label
                htmlFor="wa-message"
                className="font-semibold text-[#102651]"
              >
                Pesan Otomatis Pelanggan (Opsional)
              </Label>
              <span className="font-mono text-xs text-[#465872]">
                {input.message.length}/1000
              </span>
            </div>
            <Textarea
              id="wa-message"
              rows={4}
              maxLength={1000}
              placeholder="Tulis pesan awal yang otomatis terisi saat pelanggan membuka chat..."
              value={input.message}
              onChange={(e) => onUpdateField("message", e.target.value)}
              className="rounded-xl border-[#DCE5F2] text-base"
            />
          </div>
        </div>
      ) : (
        <div className="space-y-2">
          <Label htmlFor="qr-url" className="font-semibold text-[#102651]">
            URL Website / Katalog / Menu Online *
          </Label>
          <Input
            id="qr-url"
            type="url"
            placeholder="Contoh: https://bisnisanda.id/katalog"
            value={input.customUrl}
            onChange={(e) => onUpdateField("customUrl", e.target.value)}
            className="h-11 rounded-xl border-[#DCE5F2] text-base"
          />
          <p className="text-xs text-[#465872]">
            Cocok untuk dicetak di kartu nama, meja kafe, brosur, atau stiker
            kemasan produk.
          </p>
        </div>
      )}

      {!linkResult.ok && (
        <p
          role="alert"
          className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm font-medium text-amber-900"
        >
          {linkResult.error}
        </p>
      )}

      <div className="grid gap-5 border-t border-[#DCE5F2] pt-5 sm:grid-cols-2">
        <div className="space-y-2">
          <p className="text-xs font-semibold tracking-wide text-[#465872] uppercase">
            Warna QR (Kontras Tinggi)
          </p>
          <div className="flex flex-wrap gap-2">
            {QR_COLOR_PRESETS.map((preset) => {
              const active = input.fgColor === preset.fg;
              return (
                <button
                  key={preset.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => onUpdateField("fgColor", preset.fg)}
                  className={cn(
                    "inline-flex cursor-pointer items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors",
                    active
                      ? "border-[#245FE5] bg-[#E6F0FC] text-[#102651]"
                      : "border-[#DCE5F2] bg-white text-[#465872] hover:border-[#245FE5]"
                  )}
                >
                  <span
                    className="size-3 rounded-full border border-black/15"
                    style={{ backgroundColor: preset.fg }}
                    aria-hidden="true"
                  />
                  {preset.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="space-y-2">
          <p className="text-xs font-semibold tracking-wide text-[#465872] uppercase">
            Resolusi Unduhan PNG
          </p>
          <div className="flex flex-wrap gap-2">
            {QR_SIZE_OPTIONS.map((opt) => {
              const active = input.size === opt.value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  aria-pressed={active}
                  onClick={() => onUpdateField("size", opt.value)}
                  className={cn(
                    "cursor-pointer rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors",
                    active
                      ? "border-[#245FE5] bg-[#245FE5] text-white"
                      : "border-[#DCE5F2] bg-[#F5F8FD] text-[#102651] hover:border-[#245FE5]"
                  )}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
