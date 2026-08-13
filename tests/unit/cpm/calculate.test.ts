import { describe, expect, it } from "vitest";

import { calculateCpm } from "@/domain/cpm/calculate";

describe("calculateCpm", () => {
  it.each([
    [{ adSpend: 500, impressions: 100_000 }, 5],
    [{ adSpend: 0, impressions: 100_000 }, 0],
    [{ adSpend: 12.5, impressions: 5_000 }, 2.5],
    [{ adSpend: 1_000_000_000_000, impressions: 2_000_000_000 }, 500_000],
  ])("calculates CPM for %#", (input, costPerMille) => {
    expect(calculateCpm(input)).toEqual({ ok: true, value: { costPerMille } });
  });

  it.each([
    ["IMPRESSIONS_ZERO", "impressions", { adSpend: 500, impressions: 0 }],
    ["IMPRESSIONS_NEGATIVE", "impressions", { adSpend: 500, impressions: -1 }],
    ["IMPRESSIONS_NOT_INTEGER", "impressions", { adSpend: 500, impressions: 2.5 }],
    ["IMPRESSIONS_NOT_FINITE", "impressions", { adSpend: 500, impressions: Number.NaN }],
    ["IMPRESSIONS_NOT_FINITE", "impressions", { adSpend: 500, impressions: Number.POSITIVE_INFINITY }],
    ["AD_SPEND_NEGATIVE", "adSpend", { adSpend: -1, impressions: 100_000 }],
    ["AD_SPEND_NOT_FINITE", "adSpend", { adSpend: Number.NaN, impressions: 100_000 }],
  ])("returns %s for %#", (code, field, input) => {
    expect(calculateCpm(input)).toEqual({
      errors: [{ code, field, kind: "validation" }],
      ok: false,
    });
  });

  it("rejects a non-finite result caused by overflow", () => {
    expect(calculateCpm({ adSpend: Number.MAX_VALUE, impressions: 1 })).toEqual({
      errors: [{ code: "RESULT_NOT_FINITE", field: "form", kind: "domain" }],
      ok: false,
    });
  });
});
