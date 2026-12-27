"use client";

import type { PointerEvent as ReactPointerEvent } from "react";
import { useCallback, useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { triggerBlobDownload } from "../../_utils/image-tools-shared";
import {
  SIGNATURE_INK_COLORS,
  SIGNATURE_STROKE_WIDTHS,
  drawSignatureStrokes,
  exportSignaturePngBlob,
  type SignaturePoint,
  type SignatureStroke,
} from "../_utils/signature-canvas";

export const CANVAS_LOGICAL_WIDTH = 760;
export const CANVAS_LOGICAL_HEIGHT = 280;

export function useSignaturePad() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const activeStrokeRef = useRef<SignatureStroke | null>(null);

  const [strokes, setStrokes] = useState<SignatureStroke[]>([]);
  const [inkColor, setInkColor] = useState<string>(SIGNATURE_INK_COLORS[0].hex);
  const [strokeWidth, setStrokeWidth] = useState<number>(
    SIGNATURE_STROKE_WIDTHS[1].width
  );
  const [autoCrop, setAutoCrop] = useState<boolean>(true);
  const [isExporting, setIsExporting] = useState<boolean>(false);

  const redraw = useCallback(
    (list: readonly SignatureStroke[], live?: SignatureStroke | null) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const targetW = CANVAS_LOGICAL_WIDTH * dpr;
      const targetH = CANVAS_LOGICAL_HEIGHT * dpr;
      if (canvas.width !== targetW || canvas.height !== targetH) {
        canvas.width = targetW;
        canvas.height = targetH;
      }

      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, CANVAS_LOGICAL_WIDTH, CANVAS_LOGICAL_HEIGHT);
      drawSignatureStrokes(ctx, live ? [...list, live] : list);
    },
    []
  );

  useEffect(() => {
    redraw(strokes, activeStrokeRef.current);
  }, [strokes, redraw]);

  function getPointFromEvent(
    e: ReactPointerEvent<HTMLCanvasElement>
  ): SignaturePoint {
    const canvas = e.currentTarget;
    const rect = canvas.getBoundingClientRect();
    const scaleX = CANVAS_LOGICAL_WIDTH / Math.max(1, rect.width);
    const scaleY = CANVAS_LOGICAL_HEIGHT / Math.max(1, rect.height);
    return {
      x: (e.clientX - rect.left) * scaleX,
      y: (e.clientY - rect.top) * scaleY,
    };
  }

  function handlePointerDown(e: ReactPointerEvent<HTMLCanvasElement>) {
    e.currentTarget.setPointerCapture(e.pointerId);
    const point = getPointFromEvent(e);
    activeStrokeRef.current = {
      color: inkColor,
      width: strokeWidth,
      points: [point],
    };
    redraw(strokes, activeStrokeRef.current);
  }

  function handlePointerMove(e: ReactPointerEvent<HTMLCanvasElement>) {
    if (!activeStrokeRef.current) return;
    const point = getPointFromEvent(e);
    activeStrokeRef.current.points.push(point);
    redraw(strokes, activeStrokeRef.current);
  }

  function finishStroke() {
    if (!activeStrokeRef.current) return;
    const completed = activeStrokeRef.current;
    activeStrokeRef.current = null;
    setStrokes((prev) => [...prev, completed]);
  }

  function undo() {
    setStrokes((prev) => prev.slice(0, -1));
  }

  function clear() {
    activeStrokeRef.current = null;
    setStrokes([]);
  }

  async function downloadPng(solidWhite: boolean) {
    if (strokes.length === 0) {
      toast.error("Gambar tanda tangan terlebih dahulu.");
      return;
    }
    setIsExporting(true);
    try {
      const blob = await exportSignaturePngBlob(
        strokes,
        CANVAS_LOGICAL_WIDTH,
        CANVAS_LOGICAL_HEIGHT,
        { autoCrop, solidWhite }
      );
      triggerBlobDownload(
        blob,
        solidWhite ? "tanda-tangan-putih.png" : "tanda-tangan-transparan.png"
      );
      toast.success("Gambar tanda tangan PNG berhasil diunduh.");
    } catch (error) {
      console.error("Failed to export signature:", error);
      toast.error("Gagal mengekspor gambar tanda tangan.");
    } finally {
      setIsExporting(false);
    }
  }

  async function copyImage() {
    if (strokes.length === 0) {
      toast.error("Gambar tanda tangan terlebih dahulu.");
      return;
    }
    if (typeof ClipboardItem === "undefined" || !navigator.clipboard?.write) {
      toast.error(
        "Browser ini belum mendukung salin gambar langsung. Gunakan tombol Unduh PNG."
      );
      return;
    }
    setIsExporting(true);
    try {
      const blob = await exportSignaturePngBlob(
        strokes,
        CANVAS_LOGICAL_WIDTH,
        CANVAS_LOGICAL_HEIGHT,
        { autoCrop, solidWhite: false }
      );
      await navigator.clipboard.write([
        new ClipboardItem({ "image/png": blob }),
      ]);
      toast.success("Tanda tangan transparan disalin ke clipboard.");
    } catch {
      toast.error("Gagal menyalin gambar ke clipboard.");
    } finally {
      setIsExporting(false);
    }
  }

  return {
    canvasRef,
    hasSignature: strokes.length > 0,
    inkColor,
    strokeWidth,
    autoCrop,
    isExporting,
    setInkColor,
    setStrokeWidth,
    setAutoCrop,
    handlePointerDown,
    handlePointerMove,
    finishStroke,
    undo,
    clear,
    downloadPng,
    copyImage,
  };
}
