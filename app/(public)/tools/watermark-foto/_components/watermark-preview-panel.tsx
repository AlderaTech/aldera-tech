"use client";

import { useDropzone } from "react-dropzone";
import {
  Archive,
  Download,
  Loader2,
  Stamp,
  Trash2,
  Upload,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
  MAX_BATCH_IMAGES,
  MAX_IMAGE_FILE_BYTES,
} from "../../_utils/image-tools-shared";
import type { WatermarkPhotoItem } from "../_hooks/use-watermark-batch";

type WatermarkPreviewPanelProps = {
  photos: WatermarkPhotoItem[];
  selectedPhoto: WatermarkPhotoItem | null;
  livePreviewUrl: string | null;
  isExporting: boolean;
  onAddFiles: (files: File[]) => void;
  onSelectPhoto: (id: string) => void;
  onRemovePhoto: (id: string) => void;
  onClearAll: () => void;
  onDownloadCurrent: () => void;
  onDownloadAllZip: () => void;
};

export function WatermarkPreviewPanel({
  photos,
  selectedPhoto,
  livePreviewUrl,
  isExporting,
  onAddFiles,
  onSelectPhoto,
  onRemovePhoto,
  onClearAll,
  onDownloadCurrent,
  onDownloadAllZip,
}: WatermarkPreviewPanelProps) {
  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    multiple: true,
    accept: {
      "image/jpeg": [".jpg", ".jpeg"],
      "image/png": [".png"],
      "image/webp": [".webp"],
    },
    maxSize: MAX_IMAGE_FILE_BYTES,
    onDropAccepted: (files) => onAddFiles(files),
  });

  return (
    <div className="space-y-4 rounded-2xl border border-[#DCE5F2] bg-white p-6 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 className="text-lg font-bold text-[#102651]">
            Pratinjau & Antrean Foto ({photos.length}/{MAX_BATCH_IMAGES})
          </h2>
          <p className="text-xs text-[#465872]">
            Klik thumbnail di bawah untuk memeriksa hasil watermark di tiap
            foto.
          </p>
        </div>
        {photos.length > 0 && (
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={onClearAll}
            className="cursor-pointer rounded-full border-rose-200 text-rose-700 hover:bg-rose-50"
          >
            <Trash2 className="size-3.5" aria-hidden="true" />
            Hapus Semua
          </Button>
        )}
      </div>

      <div
        {...getRootProps()}
        className={cn(
          "flex cursor-pointer items-center justify-center gap-3 rounded-xl border-2 border-dashed px-4 py-4 text-center transition-colors",
          isDragActive
            ? "border-[#245FE5] bg-[#E6F0FC]"
            : "border-[#DCE5F2] bg-[#F5F8FD] hover:border-[#245FE5]"
        )}
      >
        <input
          {...getInputProps()}
          aria-label="Pilih foto produk untuk dipasang watermark"
        />
        <Upload className="size-5 text-[#245FE5]" aria-hidden="true" />
        <span className="text-sm font-semibold text-[#102651]">
          {photos.length > 0
            ? "Tambah foto produk lainnya..."
            : "Tarik foto produk ke sini atau klik untuk memilih (bisa banyak sekaligus)"}
        </span>
      </div>

      <div className="flex min-h-72 items-center justify-center overflow-hidden rounded-2xl border border-[#DCE5F2] bg-[#F5F8FD] p-4">
        {livePreviewUrl || selectedPhoto ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={livePreviewUrl ?? selectedPhoto?.previewUrl}
            alt="Pratinjau foto dengan watermark"
            className="max-h-[24rem] w-auto rounded-lg object-contain shadow-xs"
          />
        ) : (
          <div className="flex flex-col items-center gap-2 py-10 text-center text-[#465872]">
            <Stamp className="size-10 opacity-40" aria-hidden="true" />
            <p className="text-sm font-semibold text-[#102651]">
              Pratinjau watermark akan tampil di sini
            </p>
            <p className="max-w-xs text-xs">
              Tambahkan foto produk lalu sesuaikan teks/logo, posisi diagonal,
              dan opasitas di panel pengaturan.
            </p>
          </div>
        )}
      </div>

      {photos.length > 0 && (
        <div className="flex gap-2.5 overflow-x-auto pb-1">
          {photos.map((photo) => {
            const active = selectedPhoto?.id === photo.id;
            return (
              <div
                key={photo.id}
                className={cn(
                  "relative shrink-0 overflow-hidden rounded-xl border-2 transition-colors",
                  active ? "border-[#245FE5]" : "border-[#DCE5F2]"
                )}
              >
                <button
                  type="button"
                  onClick={() => onSelectPhoto(photo.id)}
                  className="block cursor-pointer"
                  aria-label={`Pilih pratinjau ${photo.file.name}`}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={photo.previewUrl}
                    alt={photo.file.name}
                    className="size-16 object-cover"
                  />
                </button>
                <button
                  type="button"
                  onClick={() => onRemovePhoto(photo.id)}
                  aria-label={`Hapus ${photo.file.name}`}
                  className="absolute top-1 right-1 flex size-5 cursor-pointer items-center justify-center rounded-full bg-[#102651]/80 text-white hover:bg-rose-600"
                >
                  <X className="size-3" aria-hidden="true" />
                </button>
              </div>
            );
          })}
        </div>
      )}

      <div className="flex flex-wrap gap-2.5 pt-1">
        <Button
          type="button"
          disabled={!selectedPhoto || isExporting}
          onClick={onDownloadCurrent}
          className="h-11 flex-1 cursor-pointer rounded-full bg-[#102651] px-5 text-sm font-bold text-white hover:bg-[#1B396C]"
        >
          <Download className="size-4" aria-hidden="true" />
          Unduh Foto Ini
        </Button>
        <Button
          type="button"
          disabled={photos.length === 0 || isExporting}
          onClick={onDownloadAllZip}
          className="h-11 flex-1 cursor-pointer rounded-full bg-[#245FE5] px-5 text-sm font-bold text-white hover:bg-[#174DC7]"
        >
          {isExporting ? (
            <>
              <Loader2 className="size-4 animate-spin" aria-hidden="true" />
              Memproses...
            </>
          ) : (
            <>
              <Archive className="size-4" aria-hidden="true" />
              Unduh Semua ({photos.length}) .ZIP
            </>
          )}
        </Button>
      </div>
    </div>
  );
}
