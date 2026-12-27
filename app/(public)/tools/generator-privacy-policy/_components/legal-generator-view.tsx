"use client";

import { useLegalGenerator } from "../_hooks/use-legal-generator";
import { LegalFormPanel } from "./legal-form-panel";
import { LegalPreviewPanel } from "./legal-preview-panel";

export function LegalGeneratorView({
  defaultEffectiveDate,
}: {
  defaultEffectiveDate: string;
}) {
  const {
    input,
    viewTab,
    result,
    setViewTab,
    updateField,
    reset,
    copyContent,
    downloadFile,
  } = useLegalGenerator(defaultEffectiveDate);

  return (
    <div className="grid gap-6 lg:grid-cols-12 lg:items-start">
      <div className="lg:col-span-6">
        <LegalFormPanel
          input={input}
          onUpdateField={updateField}
          onReset={reset}
        />
      </div>
      <div className="lg:sticky lg:top-24 lg:col-span-6">
        <LegalPreviewPanel
          result={result}
          viewTab={viewTab}
          onTabChange={setViewTab}
          onCopy={copyContent}
          onDownload={downloadFile}
        />
      </div>
    </div>
  );
}
