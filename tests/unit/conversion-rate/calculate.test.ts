import { describe, expect, it } from "vitest";

import { calculateConversionRate } from "@/domain/conversion-rate/calculate";

describe("calculateConversionRate", () => {
  it.each([
    [{ clicks: 1_000, conversions: 50 }, 0.05],
    [{ clicks: 1_000, conversions: 0 }, 0],
    [{ clicks: 1_000, conversions: 1_000 }, 1],
    [{ clicks: 2_000_000_000, conversions: 1_000_000_000 }, 0.5],
  ])("calculates a fractional conversion rate for %#", (input, rate) => {
    expect(calculateConversionRate(input)).toEqual({ ok: true, value: { rate } });
  });

  it.each([
    ["CLICKS_ZERO", "clicks", { clicks: 0, conversions: 0 }],
    ["CONVERSIONS_EXCEED_CLICKS", "conversions", { clicks: 100, conversions: 101 }],
    ["CONVERSIONS_NEGATIVE", "conversions", { clicks: 100, conversions: -1 }],
    ["CLICKS_NEGATIVE", "clicks", { clicks: -1, conversions: 0 }],
    ["CONVERSIONS_NOT_INTEGER", "conversions", { clicks: 100, conversions: 2.5 }],
    ["CLICKS_NOT_INTEGER", "clicks", { clicks: 100.5, conversions: 2 }],
    ["CONVERSIONS_NOT_FINITE", "conversions", { clicks: 100, conversions: Number.NaN }],
    ["CLICKS_NOT_FINITE", "clicks", { clicks: Number.POSITIVE_INFINITY, conversions: 2 }],
  ])("returns %s for %#", (code, field, input) => {
    expect(calculateConversionRate(input)).toEqual({
      errors: [{ code, field, kind: "validation" }],
      ok: false,
    });
  });
});
