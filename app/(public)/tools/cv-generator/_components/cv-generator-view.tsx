"use client";

import { useCvGenerator } from "../_hooks/use-cv-generator";
import { CvFormPanel } from "./cv-form-panel";
import { CvPreviewPanel } from "./cv-preview-panel";

export function CvGeneratorView() {
  const {
    input,
    formError,
    isGenerating,
    hasSavedDraft,
    updateField,
    addExperience,
    updateExperience,
    removeExperience,
    addEducation,
    updateEducation,
    removeEducation,
    loadSavedDraft,
    dismissDraftPrompt,
    reset,
    downloadPdf,
  } = useCvGenerator();

  return (
    <div className="grid gap-6 lg:grid-cols-12 lg:items-start">
      <div className="lg:col-span-7">
        <CvFormPanel
          input={input}
          formError={formError}
          hasSavedDraft={hasSavedDraft}
          onUpdateField={updateField}
          onAddExperience={addExperience}
          onUpdateExperience={updateExperience}
          onRemoveExperience={removeExperience}
          onAddEducation={addEducation}
          onUpdateEducation={updateEducation}
          onRemoveEducation={removeEducation}
          onLoadDraft={loadSavedDraft}
          onDismissDraft={dismissDraftPrompt}
          onReset={reset}
        />
      </div>
      <div className="lg:sticky lg:top-24 lg:col-span-5">
        <CvPreviewPanel
          input={input}
          isGenerating={isGenerating}
          onDownloadPdf={downloadPdf}
        />
      </div>
    </div>
  );
}
