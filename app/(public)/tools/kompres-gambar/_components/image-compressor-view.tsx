"use client";

import { useImageCompressor } from "../_hooks/use-image-compressor";
import { CompressControlsPanel } from "./compress-controls-panel";
import { CompressResultsPanel } from "./compress-results-panel";

export function ImageCompressorView() {
  const {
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
  } = useImageCompressor();

  return (
    <div className="grid gap-6 lg:grid-cols-12 lg:items-start">
      <div className="lg:col-span-5">
        <CompressControlsPanel
          options={options}
          itemCount={items.length}
          isProcessing={summary.isProcessing}
          onOptionsChange={setOptions}
          onAddFiles={addFiles}
          onApplyAll={applyOptionsToAll}
          onClearAll={clearAll}
        />
      </div>
      <div className="lg:col-span-7">
        <CompressResultsPanel
          items={items}
          summary={summary}
          isZipping={isZipping}
          onDownloadOne={downloadItem}
          onDownloadAllZip={downloadAllZip}
          onRemoveItem={removeItem}
        />
      </div>
    </div>
  );
}
