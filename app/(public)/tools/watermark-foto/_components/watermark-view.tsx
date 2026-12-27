"use client";

import { useWatermarkBatch } from "../_hooks/use-watermark-batch";
import { WatermarkControlsPanel } from "./watermark-controls-panel";
import { WatermarkPreviewPanel } from "./watermark-preview-panel";

export function WatermarkView() {
  const {
    options,
    photos,
    selectedPhoto,
    logoDataUrl,
    livePreviewUrl,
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
  } = useWatermarkBatch();

  return (
    <div className="grid gap-6 lg:grid-cols-12 lg:items-start">
      <div className="lg:col-span-5">
        <WatermarkControlsPanel
          options={options}
          logoDataUrl={logoDataUrl}
          onOptionsChange={setOptions}
          onLogoFile={handleLogoFile}
          onClearLogo={clearLogo}
          onReset={resetOptions}
        />
      </div>
      <div className="lg:col-span-7">
        <WatermarkPreviewPanel
          photos={photos}
          selectedPhoto={selectedPhoto}
          livePreviewUrl={livePreviewUrl}
          isExporting={isExporting}
          onAddFiles={addFiles}
          onSelectPhoto={setSelectedId}
          onRemovePhoto={removePhoto}
          onClearAll={clearAll}
          onDownloadCurrent={downloadCurrent}
          onDownloadAllZip={downloadAllZip}
        />
      </div>
    </div>
  );
}
