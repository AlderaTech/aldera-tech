"use client";

import { useMetaTagGenerator } from "../_hooks/use-meta-tag-generator";
import { MetaTagFormPanel } from "./meta-tag-form-panel";
import { MetaTagPreviewPanel } from "./meta-tag-preview-panel";

export function MetaTagGeneratorView() {
  const {
    input,
    codeTab,
    htmlCode,
    nextjsCode,
    setCodeTab,
    updateField,
    reset,
    copyCode,
  } = useMetaTagGenerator();

  return (
    <div className="grid gap-6 lg:grid-cols-12 lg:items-start">
      <div className="lg:col-span-6">
        <MetaTagFormPanel
          input={input}
          onUpdateField={updateField}
          onReset={reset}
        />
      </div>
      <div className="lg:sticky lg:top-24 lg:col-span-6">
        <MetaTagPreviewPanel
          input={input}
          codeTab={codeTab}
          htmlCode={htmlCode}
          nextjsCode={nextjsCode}
          onCodeTabChange={setCodeTab}
          onCopyCode={copyCode}
        />
      </div>
    </div>
  );
}
