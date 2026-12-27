"use client";

import { useFreeInvoice } from "../_hooks/use-free-invoice";
import { InvoiceFormPanel } from "./invoice-form-panel";
import { InvoicePreviewPanel } from "./invoice-preview-panel";

export function InvoiceGeneratorView({
  defaultIssueDate,
  defaultDueDate,
}: {
  defaultIssueDate: string;
  defaultDueDate: string;
}) {
  const {
    input,
    totals,
    logoDataUrl,
    formError,
    isGenerating,
    updateField,
    updateNumberField,
    updateItem,
    addItem,
    removeItem,
    handleLogoFile,
    clearLogo,
    reset,
    downloadPdf,
  } = useFreeInvoice(defaultIssueDate, defaultDueDate);

  return (
    <div className="grid gap-6 lg:grid-cols-12 lg:items-start">
      <div className="lg:col-span-7">
        <InvoiceFormPanel
          input={input}
          logoDataUrl={logoDataUrl}
          formError={formError}
          onUpdateField={updateField}
          onNumberChange={updateNumberField}
          onUpdateItem={updateItem}
          onAddItem={addItem}
          onRemoveItem={removeItem}
          onLogoFile={handleLogoFile}
          onClearLogo={clearLogo}
          onReset={reset}
        />
      </div>
      <div className="lg:sticky lg:top-24 lg:col-span-5">
        <InvoicePreviewPanel
          input={input}
          totals={totals}
          logoDataUrl={logoDataUrl}
          isGenerating={isGenerating}
          onDownloadPdf={downloadPdf}
        />
      </div>
    </div>
  );
}
