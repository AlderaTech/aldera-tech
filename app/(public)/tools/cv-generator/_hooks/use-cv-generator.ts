"use client";

import { useState, useSyncExternalStore } from "react";
import { toast } from "sonner";
import {
  cvGeneratorSchema,
  type CvGeneratorInput,
} from "@/lib/validations/free-tools";
import { triggerBlobDownload } from "../../_utils/image-tools-shared";
import {
  CV_STORAGE_KEY,
  DEFAULT_CV_INPUT,
  buildCvFilename,
} from "../_utils/cv-builder";

function subscribeStorage(callback: () => void) {
  window.addEventListener("storage", callback);
  return () => window.removeEventListener("storage", callback);
}

function getSavedDraftSnapshot(): string | null {
  try {
    return window.localStorage.getItem(CV_STORAGE_KEY);
  } catch {
    return null;
  }
}

export function useCvGenerator() {
  const [input, setInput] = useState<CvGeneratorInput>(DEFAULT_CV_INPUT);
  const [formError, setFormError] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [draftDismissed, setDraftDismissed] = useState(false);

  const savedDraftRaw = useSyncExternalStore(
    subscribeStorage,
    getSavedDraftSnapshot,
    () => null
  );

  function saveDraft(next: CvGeneratorInput) {
    try {
      window.localStorage.setItem(CV_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore quota/storage errors in private mode.
    }
  }

  function commitUpdate(updater: (prev: CvGeneratorInput) => CvGeneratorInput) {
    setFormError(null);
    setDraftDismissed(true);
    setInput((prev) => {
      const next = updater(prev);
      saveDraft(next);
      return next;
    });
  }

  function updateField<K extends keyof CvGeneratorInput>(
    field: K,
    value: CvGeneratorInput[K]
  ) {
    commitUpdate((prev) => ({ ...prev, [field]: value }));
  }

  function addExperience() {
    commitUpdate((prev) => ({
      ...prev,
      experiences: [
        ...prev.experiences,
        {
          id: `exp-${Date.now()}-${prev.experiences.length + 1}`,
          role: "",
          company: "",
          location: "",
          period: "",
          highlights: "",
        },
      ],
    }));
  }

  function updateExperience(
    id: string,
    patch: Partial<CvGeneratorInput["experiences"][number]>
  ) {
    commitUpdate((prev) => ({
      ...prev,
      experiences: prev.experiences.map((exp) =>
        exp.id === id ? { ...exp, ...patch } : exp
      ),
    }));
  }

  function removeExperience(id: string) {
    commitUpdate((prev) => ({
      ...prev,
      experiences: prev.experiences.filter((exp) => exp.id !== id),
    }));
  }

  function addEducation() {
    commitUpdate((prev) => ({
      ...prev,
      educations: [
        ...prev.educations,
        {
          id: `edu-${Date.now()}-${prev.educations.length + 1}`,
          institution: "",
          degree: "",
          period: "",
          note: "",
        },
      ],
    }));
  }

  function updateEducation(
    id: string,
    patch: Partial<CvGeneratorInput["educations"][number]>
  ) {
    commitUpdate((prev) => ({
      ...prev,
      educations: prev.educations.map((edu) =>
        edu.id === id ? { ...edu, ...patch } : edu
      ),
    }));
  }

  function removeEducation(id: string) {
    commitUpdate((prev) => ({
      ...prev,
      educations: prev.educations.filter((edu) => edu.id !== id),
    }));
  }

  function loadSavedDraft() {
    if (!savedDraftRaw) return;
    try {
      const parsed = cvGeneratorSchema.safeParse(JSON.parse(savedDraftRaw));
      if (!parsed.success) {
        toast.error("Draf lama tidak valid dan dilewati.");
        setDraftDismissed(true);
        return;
      }
      setInput(parsed.data);
      setDraftDismissed(true);
      toast.success("Draf CV tersimpan berhasil dimuat.");
    } catch {
      toast.error("Gagal membaca draf tersimpan.");
      setDraftDismissed(true);
    }
  }

  function reset() {
    setInput(DEFAULT_CV_INPUT);
    setFormError(null);
    setDraftDismissed(true);
    try {
      window.localStorage.removeItem(CV_STORAGE_KEY);
    } catch {
      // Ignore storage error.
    }
    toast.success("Formulir CV dikembalikan ke contoh awal.");
  }

  async function downloadPdf() {
    const parsed = cvGeneratorSchema.safeParse(input);
    if (!parsed.success) {
      const message =
        parsed.error.issues[0]?.message ?? "Lengkapi identitas wajib di CV.";
      setFormError(message);
      toast.error(message);
      return;
    }

    setIsGenerating(true);
    setFormError(null);
    try {
      const [{ pdf }, { CvPdfDocument }] = await Promise.all([
        import("@react-pdf/renderer"),
        import("../_utils/cv-pdf-document"),
      ]);
      const blob = await pdf(CvPdfDocument({ data: parsed.data })).toBlob();
      triggerBlobDownload(blob, buildCvFilename(parsed.data.fullName));
      toast.success("CV PDF ATS berhasil diunduh.");
    } catch (error) {
      console.error("Failed to generate CV PDF:", error);
      toast.error("Gagal membuat PDF CV. Silakan coba lagi.");
    } finally {
      setIsGenerating(false);
    }
  }

  return {
    input,
    formError,
    isGenerating,
    hasSavedDraft: Boolean(savedDraftRaw) && !draftDismissed,
    updateField,
    addExperience,
    updateExperience,
    removeExperience,
    addEducation,
    updateEducation,
    removeEducation,
    loadSavedDraft,
    dismissDraftPrompt: () => setDraftDismissed(true),
    reset,
    downloadPdf,
  };
}
