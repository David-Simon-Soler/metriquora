import { describe, expect, it } from "vitest";

import { calculateRoas } from "@/domain/roas/calculate";

describe("calculateRoas", () => {
  it.each([
    {
      input: { adSpend: 1_000, revenue: 4_000 },
      name: "returns 4 for the canonical example",
      ratio: 4,
    },
    {
      input: { adSpend: 1_000, revenue: 1_000 },
      name: "returns 1 when revenue equals ad spend",
      ratio: 1,
    },
    {
      input: { adSpend: 1_000, revenue: 0 },
      name: "returns 0 when revenue is zero",
      ratio: 0,
    },
    {
      input: { adSpend: 12.5, revenue: 50 },
      name: "preserves decimal precision",
      ratio: 4,
    },
    {
      input: { adSpend: 1_000_000_000_000, revenue: 4_000_000_000_000 },
      name: "supports large reasonable values",
      ratio: 4,
    },
  ])("$name", ({ input, ratio }) => {
    expect(calculateRoas(input)).toEqual({ ok: true, value: { ratio } });
  });

  it.each([
    {
      code: "AD_SPEND_ZERO",
      field: "adSpend",
      input: { adSpend: 0, revenue: 1_000 },
      name: "rejects zero ad spend",
    },
    {
      code: "AD_SPEND_NEGATIVE",
      field: "adSpend",
      input: { adSpend: -1, revenue: 1_000 },
      name: "rejects negative ad spend",
    },
    {
      code: "REVENUE_NEGATIVE",
      field: "revenue",
      input: { adSpend: 1_000, revenue: -1 },
      name: "rejects negative revenue",
    },
    {
      code: "AD_SPEND_NOT_FINITE",
      field: "adSpend",
      input: { adSpend: Number.NaN, revenue: 1_000 },
      name: "rejects NaN ad spend",
    },
    {
      code: "AD_SPEND_NOT_FINITE",
      field: "adSpend",
      input: { adSpend: Number.POSITIVE_INFINITY, revenue: 1_000 },
      name: "rejects infinite ad spend",
    },
    {
      code: "REVENUE_NOT_FINITE",
      field: "revenue",
      input: { adSpend: 1_000, revenue: Number.NEGATIVE_INFINITY },
      name: "rejects infinite revenue",
    },
  ])("$name", ({ code, field, input }) => {
    expect(calculateRoas(input)).toEqual({
      errors: [{ code, field, kind: "validation" }],
      ok: false,
    });
  });

  it("rejects a non-finite result caused by numeric overflow", () => {
    expect(
      calculateRoas({ adSpend: Number.MIN_VALUE, revenue: Number.MAX_VALUE }),
    ).toEqual({
      errors: [
        { code: "RESULT_NOT_FINITE", field: "form", kind: "domain" },
      ],
      ok: false,
    });
  });
});
