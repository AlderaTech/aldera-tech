"use client";

import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import {
  MAX_BG_REMOVE_BYTES,
  buildProcessedFilename,
  getOutputExtension,
  triggerBlobDownload,
  validateImageFile,
} from "../../_utils/image-tools-shared";
import {
  compositeCutoutBlob,
  formatRemovalProgress,
  type BgModelVariant,
} from "../_utils/bg-removal-helpers";

type RemoverStatus = "idle" | "processing" | "done" | "error";

export function useBackgroundRemover() {
  const [sourceFile, setSourceFile] = useState<File | null>(null);
  const [sourceUrl, setSourceUrl] = useState<string | null>(null);
  const [cutoutUrl, setCutoutUrl] = useState<string | null>(null);
  const [model, setModel] = useState<BgModelVariant>("isnet_quint8");
  const [bgColor, setBgColor] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<"result" | "original">("result");
  const [status, setStatus] = useState<RemoverStatus>("idle");
  const [progressLabel, setProgressLabel] = useState<string>("");
  const [progressPercent, setProgressPercent] = useState<number>(0);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isExporting, setIsExporting] = useState(false);

  const runIdRef = useRef(0);

  useEffect(() => {
    return () => {
      if (sourceUrl) URL.revokeObjectURL(sourceUrl);
    };
  }, [sourceUrl]);

  useEffect(() => {
    return () => {
      if (cutoutUrl) URL.revokeObjectURL(cutoutUrl);
    };
  }, [cutoutUrl]);

  async function runRemoval(file: File, chosenModel: BgModelVariant) {
    const currentRun = ++runIdRef.current;
    setStatus("processing");
    setErrorMessage(null);
    setProgressLabel("Menyiapkan mesin AI di browser...");
    setProgressPercent(5);

    try {
      const { removeBackground } = await import("@imgly/background-removal");
      const resultBlob = await removeBackground(file, {
        model: chosenModel,
        output: { format: "image/png" },
        progress: (key: string, current: number, total: number) => {
          if (runIdRef.current !== currentRun) return;
          const stage = formatRemovalProgress(key, current, total);
          setProgressLabel(stage.label);
          setProgressPercent(stage.percent);
        },
      });

      if (runIdRef.current !== currentRun) return;
      const nextUrl = URL.createObjectURL(resultBlob);
      setCutoutUrl(nextUrl);
      setStatus("done");
      setViewMode("result");
      setProgressPercent(100);
      toast.success("Latar belakang foto berhasil dihapus.");
    } catch (error) {
      if (runIdRef.current !== currentRun) return;
      console.error("Background removal failed:", error);
      setStatus("error");
      setErrorMessage(
        "Gagal memproses foto di browser. Pastikan koneksi internet aktif saat pertama kali mengunduh model AI, lalu coba lagi."
      );
      toast.error("Gagal menghapus latar belakang foto.");
    }
  }

  function handleSelectFile(file: File | null) {
    if (!file) return;
    const validation = validateImageFile(file, MAX_BG_REMOVE_BYTES);
    if (!validation.ok) {
      toast.error(validation.error);
      return;
    }

    setSourceFile(file);
    setSourceUrl(URL.createObjectURL(file));
    setCutoutUrl(null);
    void runRemoval(file, model);
  }

  function handleModelChange(nextModel: BgModelVariant) {
    setModel(nextModel);
    if (sourceFile && status !== "processing") {
      void runRemoval(sourceFile, nextModel);
    }
  }

  function retry() {
    if (!sourceFile) return;
    void runRemoval(sourceFile, model);
  }

  function reset() {
    runIdRef.current += 1;
    setSourceFile(null);
    setSourceUrl(null);
    setCutoutUrl(null);
    setBgColor(null);
    setViewMode("result");
    setStatus("idle");
    setProgressLabel("");
    setProgressPercent(0);
    setErrorMessage(null);
  }

  async function download(format: "png" | "jpeg" | "webp") {
    if (!cutoutUrl || !sourceFile) return;
    setIsExporting(true);
    try {
      const blob = await compositeCutoutBlob(cutoutUrl, bgColor, format);
      const ext = getOutputExtension(format);
      const filename = buildProcessedFilename(
        sourceFile.name,
        bgColor ? "bg-baru" : "tanpa-latar",
        ext
      );
      triggerBlobDownload(blob, filename);
      toast.success(`Foto hasil (${ext.toUpperCase()}) berhasil diunduh.`);
    } catch (error) {
      console.error("Export background removal failed:", error);
      toast.error("Gagal mengekspor gambar hasil.");
    } finally {
      setIsExporting(false);
    }
  }

  return {
    sourceFile,
    sourceUrl,
    cutoutUrl,
    model,
    bgColor,
    viewMode,
    status,
    progressLabel,
    progressPercent,
    errorMessage,
    isExporting,
    setBgColor,
    setViewMode,
    handleSelectFile,
    handleModelChange,
    retry,
    reset,
    download,
  };
}
