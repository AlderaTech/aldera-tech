import { describe, expect, it } from "bun:test";
import {
  DEFAULT_SELLING_INPUT,
  calculateSellingPrice,
} from "./selling-price-calc";

describe("calculateSellingPrice", () => {
  it("computes recommended price, net profit, and own-web savings in margin mode", () => {
    const res = calculateSellingPrice(DEFAULT_SELLING_INPUT);
    expect(res.ok).toBe(true);
    if (!res.ok) return;

    // Cost = 50,000 + 3,000 + 1,250 = 54,250; deductions = 6+4+5+0 = 15%; margin = 25% -> denom = 0.60
    expect(res.recommendedPrice).toBe(Math.ceil(54250 / 0.6));
    expect(res.netProfitPerUnit).toBeGreaterThan(20000);
    expect(res.effectiveMarginPercent).toBeGreaterThanOrEqual(24.9);
    expect(res.monthlyProfit).toBe(res.netProfitPerUnit * 100);
    expect(res.monthlySavingsOnOwnWeb).toBeGreaterThan(0);
  });

  it("computes recommended price in nominal profit mode", () => {
    const res = calculateSellingPrice({
      ...DEFAULT_SELLING_INPUT,
      targetMode: "profit_nominal",
      targetValue: 25000,
    });
    expect(res.ok).toBe(true);
    if (!res.ok) return;

    // (53,000 + 1,250 + 25,000) / (1 - 0.15) = 79,250 / 0.85
    expect(res.recommendedPrice).toBe(Math.ceil(79250 / 0.85));
    expect(Math.abs(res.netProfitPerUnit - 25000)).toBeLessThanOrEqual(2);
  });

  it("returns zero extra own-web savings when channel is already website at 1.5%", () => {
    const res = calculateSellingPrice({
      ...DEFAULT_SELLING_INPUT,
      channel: "website",
      adminFeePercent: 1.5,
      serviceFeePercent: 0,
      fixedFee: 0,
    });
    expect(res.ok).toBe(true);
    if (!res.ok) return;
    expect(res.monthlySavingsOnOwnWeb).toBe(0);
  });

  it("rejects impossible percentage combinations >= 100%", () => {
    const res = calculateSellingPrice({
      ...DEFAULT_SELLING_INPUT,
      adminFeePercent: 40,
      serviceFeePercent: 30,
      adsFeePercent: 10,
      targetMode: "margin_percent",
      targetValue: 25,
    });
    expect(res.ok).toBe(false);
  });

  it("rejects negative HPP", () => {
    const res = calculateSellingPrice({
      ...DEFAULT_SELLING_INPUT,
      hpp: -1000,
    });
    expect(res.ok).toBe(false);
  });
});
