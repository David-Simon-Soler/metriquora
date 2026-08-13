import { describe, expect, it } from "vitest";

import { calculateCtr } from "@/domain/ctr/calculate";

describe("calculateCtr", () => {
  it.each([
    [{ clicks: 2_500, impressions: 100_000 }, 0.025],
    [{ clicks: 0, impressions: 100_000 }, 0],
    [{ clicks: 100_000, impressions: 100_000 }, 1],
    [{ clicks: 1_000_000_000, impressions: 2_000_000_000 }, 0.5],
  ])("calculates a fractional CTR for %#", (input, rate) => {
    expect(calculateCtr(input)).toEqual({ ok: true, value: { rate } });
  });

  it.each([
    ["IMPRESSIONS_ZERO", "impressions", { clicks: 0, impressions: 0 }],
    ["CLICKS_EXCEED_IMPRESSIONS", "clicks", { clicks: 101, impressions: 100 }],
    ["CLICKS_NEGATIVE", "clicks", { clicks: -1, impressions: 100 }],
    ["IMPRESSIONS_NEGATIVE", "impressions", { clicks: 0, impressions: -1 }],
    ["CLICKS_NOT_INTEGER", "clicks", { clicks: 2.5, impressions: 100 }],
    ["IMPRESSIONS_NOT_INTEGER", "impressions", { clicks: 2, impressions: 100.5 }],
    ["CLICKS_NOT_FINITE", "clicks", { clicks: Number.NaN, impressions: 100 }],
    ["IMPRESSIONS_NOT_FINITE", "impressions", { clicks: 2, impressions: Number.POSITIVE_INFINITY }],
  ])("returns %s for %#", (code, field, input) => {
    expect(calculateCtr(input)).toEqual({
      errors: [{ code, field, kind: "validation" }],
      ok: false,
    });
  });
});
