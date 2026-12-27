"use client";

import { useSellingCalculator } from "../_hooks/use-selling-calculator";
import { SellingInputPanel } from "./selling-input-panel";
import { SellingResultPanel } from "./selling-result-panel";

export function SellingCalculatorView() {
  const {
    input,
    result,
    activePreset,
    selectChannel,
    updateNumberField,
    setTargetMode,
    reset,
    copySummary,
  } = useSellingCalculator();

  return (
    <div className="grid gap-6 lg:grid-cols-12 lg:items-start">
      <div className="lg:col-span-7">
        <SellingInputPanel
          input={input}
          activePreset={activePreset}
          onSelectChannel={selectChannel}
          onNumberChange={updateNumberField}
          onTargetModeChange={setTargetMode}
          onReset={reset}
        />
      </div>
      <div className="lg:sticky lg:top-24 lg:col-span-5">
        <SellingResultPanel
          result={result}
          channelLabel={activePreset.label}
          monthlyUnits={input.monthlyUnits}
          onCopySummary={copySummary}
        />
      </div>
    </div>
  );
}
