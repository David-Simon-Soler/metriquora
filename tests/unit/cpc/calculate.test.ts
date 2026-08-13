import { describe, expect, it } from "vitest";

import { calculateCpc } from "@/domain/cpc/calculate";

describe("calculateCpc", () => {
  it.each([
    [{ adSpend: 500, clicks: 1_000 }, 0.5],
    [{ adSpend: 0, clicks: 1_000 }, 0],
    [{ adSpend: 12.5, clicks: 5 }, 2.5],
    [{ adSpend: 1_000_000_000_000, clicks: 2_000_000_000 }, 500],
  ])("calculates CPC for %#", (input, costPerClick) => {
    expect(calculateCpc(input)).toEqual({ ok: true, value: { costPerClick } });
  });

  it.each([
    ["CLICKS_ZERO", "clicks", { adSpend: 500, clicks: 0 }],
    ["CLICKS_NEGATIVE", "clicks", { adSpend: 500, clicks: -1 }],
    ["CLICKS_NOT_INTEGER", "clicks", { adSpend: 500, clicks: 2.5 }],
    ["CLICKS_NOT_FINITE", "clicks", { adSpend: 500, clicks: Number.NaN }],
    ["CLICKS_NOT_FINITE", "clicks", { adSpend: 500, clicks: Number.POSITIVE_INFINITY }],
    ["AD_SPEND_NEGATIVE", "adSpend", { adSpend: -1, clicks: 1_000 }],
    ["AD_SPEND_NOT_FINITE", "adSpend", { adSpend: Number.NaN, clicks: 1_000 }],
    ["AD_SPEND_NOT_FINITE", "adSpend", { adSpend: Number.POSITIVE_INFINITY, clicks: 1_000 }],
  ])("returns %s for %#", (code, field, input) => {
    expect(calculateCpc(input)).toEqual({
      errors: [{ code, field, kind: "validation" }],
      ok: false,
    });
  });
});
