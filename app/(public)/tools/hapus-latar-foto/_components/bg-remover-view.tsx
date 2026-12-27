"use client";

import { useBackgroundRemover } from "../_hooks/use-background-remover";
import { BgPreviewPanel } from "./bg-preview-panel";
import { BgUploadControls } from "./bg-upload-controls";

export function BgRemoverView() {
  const {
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
  } = useBackgroundRemover();

  return (
    <div className="grid gap-6 lg:grid-cols-12 lg:items-start">
      <div className="lg:col-span-5">
        <BgUploadControls
          sourceFile={sourceFile}
          model={model}
          bgColor={bgColor}
          isProcessing={status === "processing"}
          onSelectFile={handleSelectFile}
          onModelChange={handleModelChange}
          onBgColorChange={setBgColor}
          onReset={reset}
        />
      </div>
      <div className="lg:col-span-7">
        <BgPreviewPanel
          sourceUrl={sourceUrl}
          cutoutUrl={cutoutUrl}
          bgColor={bgColor}
          viewMode={viewMode}
          status={status}
          progressLabel={progressLabel}
          progressPercent={progressPercent}
          errorMessage={errorMessage}
          isExporting={isExporting}
          onViewModeChange={setViewMode}
          onRetry={retry}
          onDownload={download}
        />
      </div>
    </div>
  );
}
