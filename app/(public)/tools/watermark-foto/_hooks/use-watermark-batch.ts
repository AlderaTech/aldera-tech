"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { toast } from "sonner";
import type { ImageWatermarkOptions } from "@/lib/validations/free-tools";
import {
  MAX_BATCH_IMAGES,
  MAX_IMAGE_FILE_BYTES,
  triggerBlobDownload,
  validateImageFile,
} from "../../_utils/image-tools-shared";
import {
  DEFAULT_WATERMARK_OPTIONS,
  renderWatermarkedBlob,
} from "../_utils/watermark-renderer";

export type WatermarkPhotoItem = {
  id: string;
  file: File;
  previewUrl: string;
};

const MAX_LOGO_BYTES = 2 * 1024 * 1024;

export function useWatermarkBatch() {
  const [options, setOptions] = useState<ImageWatermarkOptions>(
    DEFAULT_WATERMARK_OPTIONS
  );
  const [photos, setPhotos] = useState<WatermarkPhotoItem[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [logoDataUrl, setLogoDataUrl] = useState<string | null>(null);
  const [livePreviewUrl, setLivePreviewUrl] = useState<string | null>(null);
  const [isExporting, setIsExporting] = useState(false);

  const photosRef = useRef<WatermarkPhotoItem[]>(photos);
  useEffect(() => {
    photosRef.current = photos;
  }, [photos]);

  const livePreviewUrlRef = useRef<string | null>(livePreviewUrl);
  useEffect(() => {
    livePreviewUrlRef.current = livePreviewUrl;
  }, [livePreviewUrl]);

  useEffect(() => {
    return () => {
      for (const photo of photosRef.current) {
        URL.revokeObjectURL(photo.previewUrl);
      }
      if (livePreviewUrlRef.current) {
        URL.revokeObjectURL(livePreviewUrlRef.current);
      }
    };
  }, []);

  const selectedPhoto = useMemo(
    () => photos.find((p) => p.id === selectedId) ?? photos[0] ?? null,
    [photos, selectedId]
  );

  useEffect(() => {
    if (!selectedPhoto) return;

    let cancelled = false;
    const timer = window.setTimeout(async () => {
      try {
        const { blob } = await renderWatermarkedBlob(
          selectedPhoto.file,
          options,
          logoDataUrl
        );
        if (cancelled) return;
        const nextUrl = URL.createObjectURL(blob);
        setLivePreviewUrl((prev) => {
          if (prev) URL.revokeObjectURL(prev);
          return nextUrl;
        });
      } catch (error) {
        console.error("Watermark preview render failed:", error);
      }
    }, 120);

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [selectedPhoto, options, logoDataUrl]);

  function addFiles(files: File[]) {
    const remaining = MAX_BATCH_IMAGES - photosRef.current.length;
    if (remaining <= 0) {
      toast.error(`Maksimal ${MAX_BATCH_IMAGES} foto per sesi.`);
      return;
    }

    const accepted: WatermarkPhotoItem[] = [];
    for (const file of files.slice(0, remaining)) {
      const check = validateImageFile(file, MAX_IMAGE_FILE_BYTES);
      if (!check.ok) {
        toast.error(check.error);
        continue;
      }
      accepted.push({
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
        file,
        previewUrl: URL.createObjectURL(file),
      });
    }

    if (accepted.length === 0) return;

    setPhotos((prev) => [...prev, ...accepted]);
    if (!selectedId) {
      setSelectedId(accepted[0].id);
    }
  }

  function removePhoto(id: string) {
    setPhotos((prev) => {
      const target = prev.find((p) => p.id === id);
      if (target) URL.revokeObjectURL(target.previewUrl);
      const next = prev.filter((p) => p.id !== id);
      if (selectedId === id) {
        setSelectedId(next[0]?.id ?? null);
      }
      return next;
    });
  }

  function clearAll() {
    for (const photo of photosRef.current) {
      URL.revokeObjectURL(photo.previewUrl);
    }
    setPhotos([]);
    setSelectedId(null);
  }

  function handleLogoFile(file: File | null) {
    if (!file) return;
    const check = validateImageFile(file, MAX_LOGO_BYTES);
    if (!check.ok) {
      toast.error(check.error);
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setLogoDataUrl(reader.result);
        setOptions((prev) => ({ ...prev, mode: "logo" }));
        toast.success("Logo watermark berhasil dimuat.");
      }
    };
    reader.onerror = () => toast.error("Gagal membaca file logo.");
    reader.readAsDataURL(file);
  }

  function clearLogo() {
    setLogoDataUrl(null);
  }

  function resetOptions() {
    setOptions(DEFAULT_WATERMARK_OPTIONS);
    toast.success("Pengaturan watermark dikembalikan ke awal.");
  }

  async function downloadCurrent() {
    if (!selectedPhoto) return;
    if (options.mode === "logo" && !logoDataUrl) {
      toast.error("Unggah logo terlebih dahulu atau gunakan mode teks.");
      return;
    }
    setIsExporting(true);
    try {
      const { blob, outputName } = await renderWatermarkedBlob(
        selectedPhoto.file,
        options,
        logoDataUrl
      );
      triggerBlobDownload(blob, outputName);
      toast.success(`Mengunduh ${outputName}`);
    } catch (error) {
      console.error("Failed to download watermarked image:", error);
      toast.error("Gagal mengekspor gambar.");
    } finally {
      setIsExporting(false);
    }
  }

  async function downloadAllZip() {
    if (photos.length === 0) return;
    if (options.mode === "logo" && !logoDataUrl) {
      toast.error("Unggah logo terlebih dahulu atau gunakan mode teks.");
      return;
    }
    setIsExporting(true);
    try {
      const { default: JSZip } = await import("jszip");
      const zip = new JSZip();
      const usedNames = new Map<string, number>();

      for (const item of photos) {
        const { blob, outputName } = await renderWatermarkedBlob(
          item.file,
          options,
          logoDataUrl
        );
        const count = usedNames.get(outputName) ?? 0;
        usedNames.set(outputName, count + 1);
        const uniqueName =
          count === 0
            ? outputName
            : outputName.replace(/(\.[^.]+)$/, `-${count + 1}$1`);
        zip.file(uniqueName, blob);
      }

      const zipBlob = await zip.generateAsync({ type: "blob" });
      triggerBlobDownload(zipBlob, `aldera-watermark-${photos.length}.zip`);
      toast.success(`${photos.length} foto ber-watermark diunduh dalam ZIP.`);
    } catch (error) {
      console.error("Failed to export watermark ZIP:", error);
      toast.error("Gagal membuat arsip ZIP.");
    } finally {
      setIsExporting(false);
    }
  }

  return {
    options,
    photos,
    selectedPhoto,
    logoDataUrl,
    livePreviewUrl: selectedPhoto ? livePreviewUrl : null,
    isExporting,
    setOptions,
    setSelectedId,
    addFiles,
    removePhoto,
    clearAll,
    handleLogoFile,
    clearLogo,
    resetOptions,
    downloadCurrent,
    downloadAllZip,
  };
}
