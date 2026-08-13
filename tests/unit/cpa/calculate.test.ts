import { describe, expect, it } from "vitest";

import { calculateCpa } from "@/domain/cpa/calculate";

describe("calculateCpa architecture prototype", () => {
  it.each([
    {
      input: { adSpend: 1_000, conversions: 20 },
      name: "returns 50 for the canonical example",
      value: 50,
    },
    {
      input: { adSpend: 0, conversions: 20 },
      name: "returns 0 when ad spend is zero",
      value: 0,
    },
    {
      input: { adSpend: 12.5, conversions: 2.5 },
      name: "preserves decimal precision",
      value: 5,
    },
    {
      input: { adSpend: 1_000_000_000_000, conversions: 20_000_000 },
      name: "supports large reasonable values",
      value: 50_000,
    },
  ])("$name", ({ input, value }) => {
    expect(calculateCpa(input)).toEqual({
      ok: true,
      value: { costPerAcquisition: value },
    });
  });

  it.each([
    {
      code: "CONVERSIONS_ZERO",
      field: "conversions",
      input: { adSpend: 1_000, conversions: 0 },
      name: "rejects zero conversions",
    },
    {
      code: "AD_SPEND_NEGATIVE",
      field: "adSpend",
      input: { adSpend: -1, conversions: 20 },
      name: "rejects negative ad spend",
    },
    {
      code: "CONVERSIONS_NEGATIVE",
      field: "conversions",
      input: { adSpend: 1_000, conversions: -1 },
      name: "rejects negative conversions",
    },
    {
      code: "AD_SPEND_NOT_FINITE",
      field: "adSpend",
      input: { adSpend: Number.NaN, conversions: 20 },
      name: "rejects NaN ad spend",
    },
    {
      code: "AD_SPEND_NOT_FINITE",
      field: "adSpend",
      input: { adSpend: Number.POSITIVE_INFINITY, conversions: 20 },
      name: "rejects infinite ad spend",
    },
    {
      code: "CONVERSIONS_NOT_FINITE",
      field: "conversions",
      input: { adSpend: 1_000, conversions: Number.NEGATIVE_INFINITY },
      name: "rejects infinite conversions",
    },
  ])("$name", ({ code, field, input }) => {
    expect(calculateCpa(input)).toEqual({
      errors: [{ code, field, kind: "validation" }],
      ok: false,
    });
  });

  it("rejects a non-finite result caused by numeric overflow", () => {
    expect(
      calculateCpa({
        adSpend: Number.MAX_VALUE,
        conversions: Number.MIN_VALUE,
      }),
    ).toEqual({
      errors: [
        { code: "RESULT_NOT_FINITE", field: "form", kind: "domain" },
      ],
      ok: false,
    });
  });
});
