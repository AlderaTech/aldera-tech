"use client";

import { Archive, Download, ImageDown, Loader2, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  calculateSavingsPercent,
  formatFileSize,
} from "../../_utils/image-tools-shared";
import type { CompressQueueItem } from "../_hooks/use-image-compressor";

type CompressResultsPanelProps = {
  items: CompressQueueItem[];
  summary: {
    totalCount: number;
    doneCount: number;
    totalOriginal: number;
    totalCompressed: number;
    isProcessing: boolean;
  };
  isZipping: boolean;
  onDownloadOne: (item: CompressQueueItem) => void;
  onDownloadAllZip: () => void;
  onRemoveItem: (id: string) => void;
};

export function CompressResultsPanel({
  items,
  summary,
  isZipping,
  onDownloadOne,
  onDownloadAllZip,
  onRemoveItem,
}: CompressResultsPanelProps) {
  const totalSavings = calculateSavingsPercent(
    summary.totalOriginal,
    summary.totalCompressed
  );

  return (
    <div className="space-y-4 rounded-2xl border border-[#DCE5F2] bg-white p-6 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#DCE5F2] pb-4">
        <div>
          <h2 className="text-lg font-bold text-[#102651]">
            2. Hasil Kompresi ({summary.doneCount}/{summary.totalCount})
          </h2>
          {summary.doneCount > 0 && (
            <p className="text-xs text-[#465872]">
              Total: {formatFileSize(summary.totalOriginal)} →{" "}
              <strong className="font-mono text-[#102651]">
                {formatFileSize(summary.totalCompressed)}
              </strong>{" "}
              {totalSavings > 0 && (
                <span className="font-bold text-emerald-700">
                  (hemat {totalSavings}%)
                </span>
              )}
            </p>
          )}
        </div>

        <Button
          type="button"
          disabled={
            summary.doneCount === 0 || isZipping || summary.isProcessing
          }
          onClick={onDownloadAllZip}
          className="h-10 cursor-pointer rounded-full bg-[#245FE5] px-5 text-xs font-bold text-white hover:bg-[#174DC7]"
        >
          {isZipping ? (
            <>
              <Loader2 className="size-3.5 animate-spin" aria-hidden="true" />
              Menyiapkan ZIP...
            </>
          ) : (
            <>
              <Archive className="size-3.5" aria-hidden="true" />
              Unduh Semua (.ZIP)
            </>
          )}
        </Button>
      </div>

      {items.length === 0 ? (
        <div className="flex min-h-72 flex-col items-center justify-center gap-2 rounded-2xl border border-dashed border-[#DCE5F2] bg-[#F5F8FD] p-8 text-center text-[#465872]">
          <ImageDown className="size-10 opacity-40" aria-hidden="true" />
          <p className="text-sm font-semibold text-[#102651]">
            Belum ada gambar di antrean
          </p>
          <p className="max-w-xs text-xs">
            Tambahkan foto produk atau gambar website di panel kiri untuk
            mengubahnya ke WebP/JPG/PNG secara instan.
          </p>
        </div>
      ) : (
        <ul className="space-y-3">
          {items.map((item) => {
            const savings = calculateSavingsPercent(
              item.file.size,
              item.compressedSize
            );
            return (
              <li
                key={item.id}
                className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#DCE5F2] bg-[#F5F8FD] p-3"
              >
                <div className="flex min-w-0 flex-1 items-center gap-3">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={item.previewUrl}
                    alt={item.file.name}
                    className="size-14 shrink-0 rounded-lg border border-[#DCE5F2] bg-white object-cover"
                  />
                  <div className="min-w-0">
                    <p className="truncate text-sm font-bold text-[#102651]">
                      {item.outputName}
                    </p>
                    {item.status === "processing" && (
                      <p className="mt-0.5 inline-flex items-center gap-1.5 text-xs text-[#245FE5]">
                        <Loader2
                          className="size-3.5 animate-spin"
                          aria-hidden="true"
                        />
                        Mengompres...
                      </p>
                    )}
                    {item.status === "error" && (
                      <p className="mt-0.5 text-xs text-rose-700">
                        {item.error}
                      </p>
                    )}
                    {item.status === "done" && (
                      <p className="mt-0.5 font-mono text-xs text-[#465872]">
                        {formatFileSize(item.file.size)} →{" "}
                        <strong className="text-[#102651]">
                          {formatFileSize(item.compressedSize)}
                        </strong>{" "}
                        · {item.width}×{item.height}
                        {savings > 0 && (
                          <span className="ml-1.5 rounded-full bg-emerald-100 px-2 py-0.5 font-sans text-[11px] font-bold text-emerald-800">
                            -{savings}%
                          </span>
                        )}
                      </p>
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-1.5">
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    disabled={item.status !== "done"}
                    onClick={() => onDownloadOne(item)}
                    className="h-9 cursor-pointer rounded-full border-[#DCE5F2] bg-white text-xs font-semibold text-[#102651]"
                  >
                    <Download className="size-3.5" aria-hidden="true" />
                    Unduh
                  </Button>
                  <button
                    type="button"
                    onClick={() => onRemoveItem(item.id)}
                    aria-label={`Hapus ${item.file.name}`}
                    className="flex size-9 cursor-pointer items-center justify-center rounded-full border border-[#DCE5F2] bg-white text-[#465872] hover:border-rose-200 hover:text-rose-700"
                  >
                    <X className="size-4" aria-hidden="true" />
                  </button>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
