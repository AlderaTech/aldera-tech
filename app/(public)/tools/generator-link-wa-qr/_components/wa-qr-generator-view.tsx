"use client";

import { useWaQrGenerator } from "../_hooks/use-wa-qr-generator";
import { WaQrFormPanel } from "./wa-qr-form-panel";
import { WaQrPreviewPanel } from "./wa-qr-preview-panel";

export function WaQrGeneratorView() {
  const {
    input,
    linkResult,
    qrPngDataUrl,
    qrError,
    updateField,
    applyTemplate,
    reset,
    copyLink,
    downloadPng,
    downloadSvg,
  } = useWaQrGenerator();

  return (
    <div className="grid gap-6 lg:grid-cols-12 lg:items-start">
      <div className="lg:col-span-7">
        <WaQrFormPanel
          input={input}
          linkResult={linkResult}
          onUpdateField={updateField}
          onApplyTemplate={applyTemplate}
          onReset={reset}
        />
      </div>
      <div className="lg:sticky lg:top-24 lg:col-span-5">
        <WaQrPreviewPanel
          input={input}
          linkResult={linkResult}
          qrPngDataUrl={qrPngDataUrl}
          qrError={qrError}
          onCopyLink={copyLink}
          onDownloadPng={downloadPng}
          onDownloadSvg={downloadSvg}
        />
      </div>
    </div>
  );
}
