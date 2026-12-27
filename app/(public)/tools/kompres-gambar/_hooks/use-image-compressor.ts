"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { toast } from "sonner";
import type { ImageCompressOptions } from "@/lib/validations/free-tools";
import {
  MAX_BATCH_IMAGES,
  MAX_IMAGE_FILE_BYTES,
  triggerBlobDownload,
  validateImageFile,
} from "../../_utils/image-tools-shared";
import {
  DEFAULT_COMPRESS_OPTIONS,
  compressImageFile,
} from "../_utils/image-compressor";

export type CompressQueueItem = {
  id: string;
  file: File;
  previewUrl: string;
  status: "processing" | "done" | "error";
  compressedBlob: Blob | null;
  compressedSize: number;
  width: number;
  height: number;
  outputName: string;
  error: string | null;
};

export function useImageCompressor() {
  const [options, setOptions] = useState<ImageCompressOptions>(
    DEFAULT_COMPRESS_OPTIONS
  );
  const [items, setItems] = useState<CompressQueueItem[]>([]);
  const [isZipping, setIsZipping] = useState(false);

  const itemsRef = useRef<CompressQueueItem[]>(items);
  useEffect(() => {
    itemsRef.current = items;
  }, [items]);

  useEffect(() => {
    return () => {
      for (const item of itemsRef.current) {
        URL.revokeObjectURL(item.previewUrl);
      }
    };
  }, []);

  async function processSingle(
    id: string,
    file: File,
    activeOptions: ImageCompressOptions
  ) {
    try {
      const output = await compressImageFile(file, activeOptions);
      setItems((prev) =>
        prev.map((item) =>
          item.id === id
            ? {
                ...item,
                status: "done",
                compressedBlob: output.blob,
                compressedSize: output.blob.size,
                width: output.width,
                height: output.height,
                outputName: output.outputName,
                error: null,
              }
            : item
        )
      );
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "Gagal mengompres gambar.";
      setItems((prev) =>
        prev.map((item) =>
          item.id === id ? { ...item, status: "error", error: message } : item
        )
      );
    }
  }

  function addFiles(files: File[]) {
    const remainingSlots = MAX_BATCH_IMAGES - itemsRef.current.length;
    if (remainingSlots <= 0) {
      toast.error(
        `Maksimal ${MAX_BATCH_IMAGES} foto sekaligus dalam satu sesi.`
      );
      return;
    }

    const accepted: CompressQueueItem[] = [];
    for (const file of files.slice(0, remainingSlots)) {
      const check = validateImageFile(file, MAX_IMAGE_FILE_BYTES);
      if (!check.ok) {
        toast.error(check.error);
        continue;
      }
      accepted.push({
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
        file,
        previewUrl: URL.createObjectURL(file),
        status: "processing",
        compressedBlob: null,
        compressedSize: 0,
        width: 0,
        height: 0,
        outputName: file.name,
        error: null,
      });
    }

    if (accepted.length === 0) return;

    setItems((prev) => [...prev, ...accepted]);
    for (const entry of accepted) {
      void processSingle(entry.id, entry.file, options);
    }
  }

  function applyOptionsToAll() {
    if (items.length === 0) return;
    setItems((prev) =>
      prev.map((item) => ({ ...item, status: "processing", error: null }))
    );
    for (const item of items) {
      void processSingle(item.id, item.file, options);
    }
    toast.success("Pengaturan kompresi diterapkan ke semua foto.");
  }

  function removeItem(id: string) {
    setItems((prev) => {
      const target = prev.find((item) => item.id === id);
      if (target) URL.revokeObjectURL(target.previewUrl);
      return prev.filter((item) => item.id !== id);
    });
  }

  function clearAll() {
    for (const item of itemsRef.current) {
      URL.revokeObjectURL(item.previewUrl);
    }
    setItems([]);
  }

  function downloadItem(item: CompressQueueItem) {
    if (!item.compressedBlob) return;
    triggerBlobDownload(item.compressedBlob, item.outputName);
    toast.success(`Mengunduh ${item.outputName}`);
  }

  async function downloadAllZip() {
    const doneItems = items.filter(
      (item) => item.status === "done" && item.compressedBlob
    );
    if (doneItems.length === 0) return;

    setIsZipping(true);
    try {
      const { default: JSZip } = await import("jszip");
      const zip = new JSZip();
      const usedNames = new Map<string, number>();

      for (const item of doneItems) {
        if (!item.compressedBlob) continue;
        const count = usedNames.get(item.outputName) ?? 0;
        usedNames.set(item.outputName, count + 1);
        const uniqueName =
          count === 0
            ? item.outputName
            : item.outputName.replace(/(\.[^.]+)$/, `-${count + 1}$1`);
        zip.file(uniqueName, item.compressedBlob);
      }

      const zipBlob = await zip.generateAsync({ type: "blob" });
      triggerBlobDownload(
        zipBlob,
        `aldera-kompres-gambar-${doneItems.length}.zip`
      );
      toast.success(`${doneItems.length} gambar diunduh dalam file ZIP.`);
    } catch (error) {
      console.error("Failed to create ZIP archive:", error);
      toast.error("Gagal membuat arsip ZIP.");
    } finally {
      setIsZipping(false);
    }
  }

  const summary = useMemo(() => {
    const done = items.filter((item) => item.status === "done");
    const totalOriginal = done.reduce((sum, item) => sum + item.file.size, 0);
    const totalCompressed = done.reduce(
      (sum, item) => sum + item.compressedSize,
      0
    );
    const isProcessing = items.some((item) => item.status === "processing");
    return {
      totalCount: items.length,
      doneCount: done.length,
      totalOriginal,
      totalCompressed,
      isProcessing,
    };
  }, [items]);

  return {
    options,
    items,
    summary,
    isZipping,
    setOptions,
    addFiles,
    applyOptionsToAll,
    removeItem,
    clearAll,
    downloadItem,
    downloadAllZip,
  };
}
