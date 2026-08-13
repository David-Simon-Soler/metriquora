import { describe, expect, it } from "vitest";

import { calculateCampaignScenario } from "@/domain/campaign-simulator/calculate";
import type { CampaignSimulatorInput } from "@/domain/campaign-simulator/types";

const canonicalInput: CampaignSimulatorInput = {
  adSpend: 1_000,
  cpc: 0.5,
  conversionRate: 0.05,
  averageOrderValue: 50,
  grossMargin: 0.4,
  additionalCosts: 200,
};

describe("calculateCampaignScenario", () => {
  it("calculates the canonical scenario without intermediate rounding", () => {
    expect(calculateCampaignScenario(canonicalInput)).toEqual({
      ok: true,
      value: {
        clicks: 2_000,
        expectedConversions: 100,
        revenue: 5_000,
        grossProfit: 2_000,
        totalCosts: 1_200,
        profit: 800,
        roas: { status: "defined", value: 5 },
        cpa: { status: "defined", value: 10 },
        roi: { status: "defined", value: 2 / 3 },
        breakEvenRoas: { status: "defined", value: 3 },
      },
    });
  });

  it("keeps expected conversions continuous instead of rounding event counts", () => {
    const result = calculateCampaignScenario({
      ...canonicalInput,
      adSpend: 127,
      cpc: 1,
      conversionRate: 0.1,
    });

    expect(result.ok).toBe(true);
    if (result.ok) {
      expect(result.value.clicks).toBe(127);
      expect(result.value.expectedConversions).toBeCloseTo(12.7);
    }
  });

  it.each([
    { averageOrderValue: 50, grossMargin: 0.4, name: "profitable", profit: 800 },
    { averageOrderValue: 30, grossMargin: 0.4, name: "break-even", profit: 0 },
    { averageOrderValue: 20, grossMargin: 0.4, name: "unprofitable", profit: -400 },
    { averageOrderValue: 50, grossMargin: 0, name: "zero margin", profit: -1_200 },
    { averageOrderValue: 50, grossMargin: 1, name: "full margin", profit: 3_800 },
  ])("calculates the $name boundary scenario", ({ averageOrderValue, grossMargin, profit }) => {
    const result = calculateCampaignScenario({
      ...canonicalInput,
      averageOrderValue,
      grossMargin,
    });

    expect(result.ok).toBe(true);
    if (result.ok) expect(result.value.profit).toBeCloseTo(profit);
  });

  it("marks CPA as not applicable when conversion rate is zero", () => {
    const result = calculateCampaignScenario({ ...canonicalInput, conversionRate: 0 });

    expect(result).toEqual({
      ok: true,
      value: {
        clicks: 2_000,
        expectedConversions: 0,
        revenue: 0,
        grossProfit: 0,
        totalCosts: 1_200,
        profit: -1_200,
        roas: { status: "defined", value: 0 },
        cpa: { reason: "EXPECTED_CONVERSIONS_ZERO", status: "notApplicable" },
        roi: { status: "defined", value: -1 },
        breakEvenRoas: { status: "defined", value: 3 },
      },
    });
  });

  it("marks spend-based ratios as not applicable when ad spend is zero", () => {
    const result = calculateCampaignScenario({ ...canonicalInput, adSpend: 0 });

    expect(result).toEqual({
      ok: true,
      value: {
        clicks: 0,
        expectedConversions: 0,
        revenue: 0,
        grossProfit: 0,
        totalCosts: 200,
        profit: -200,
        roas: { reason: "AD_SPEND_ZERO", status: "notApplicable" },
        cpa: { reason: "EXPECTED_CONVERSIONS_ZERO", status: "notApplicable" },
        roi: { status: "defined", value: -1 },
        breakEvenRoas: { reason: "AD_SPEND_ZERO", status: "notApplicable" },
      },
    });
  });

  it("marks ROI as not applicable when total costs are zero", () => {
    const result = calculateCampaignScenario({
      ...canonicalInput,
      adSpend: 0,
      additionalCosts: 0,
    });

    expect(result.ok).toBe(true);
    if (result.ok) {
      expect(result.value.profit).toBe(0);
      expect(result.value.roi).toEqual({
        reason: "TOTAL_COSTS_ZERO",
        status: "notApplicable",
      });
    }
  });

  it("derives the classic break-even ROAS when additional costs are zero", () => {
    const result = calculateCampaignScenario({ ...canonicalInput, additionalCosts: 0 });

    expect(result.ok).toBe(true);
    if (result.ok) {
      expect(result.value.totalCosts).toBe(1_000);
      expect(result.value.breakEvenRoas).toEqual({ status: "defined", value: 2.5 });
    }
  });

  it("marks break-even ROAS as not applicable when gross margin is zero", () => {
    const result = calculateCampaignScenario({ ...canonicalInput, grossMargin: 0 });

    expect(result.ok).toBe(true);
    if (result.ok) {
      expect(result.value.breakEvenRoas).toEqual({
        reason: "GROSS_MARGIN_ZERO",
        status: "notApplicable",
      });
    }
  });

  it.each([
    ["AD_SPEND_NEGATIVE", "adSpend", { adSpend: -1 }],
    ["AD_SPEND_NOT_FINITE", "adSpend", { adSpend: Number.NaN }],
    ["AD_SPEND_NOT_FINITE", "adSpend", { adSpend: Number.POSITIVE_INFINITY }],
    ["CPC_NOT_POSITIVE", "cpc", { cpc: 0 }],
    ["CPC_NOT_POSITIVE", "cpc", { cpc: -1 }],
    ["CPC_NOT_FINITE", "cpc", { cpc: Number.NaN }],
    ["CPC_NOT_FINITE", "cpc", { cpc: Number.POSITIVE_INFINITY }],
    ["CONVERSION_RATE_OUT_OF_RANGE", "conversionRate", { conversionRate: -0.01 }],
    ["CONVERSION_RATE_OUT_OF_RANGE", "conversionRate", { conversionRate: 1.01 }],
    ["CONVERSION_RATE_NOT_FINITE", "conversionRate", { conversionRate: Number.NaN }],
    [
      "CONVERSION_RATE_NOT_FINITE",
      "conversionRate",
      { conversionRate: Number.POSITIVE_INFINITY },
    ],
    ["AVERAGE_ORDER_VALUE_NEGATIVE", "averageOrderValue", { averageOrderValue: -1 }],
    ["AVERAGE_ORDER_VALUE_NOT_FINITE", "averageOrderValue", { averageOrderValue: Number.NaN }],
    [
      "AVERAGE_ORDER_VALUE_NOT_FINITE",
      "averageOrderValue",
      { averageOrderValue: Number.POSITIVE_INFINITY },
    ],
    ["GROSS_MARGIN_OUT_OF_RANGE", "grossMargin", { grossMargin: -0.01 }],
    ["GROSS_MARGIN_OUT_OF_RANGE", "grossMargin", { grossMargin: 1.01 }],
    ["GROSS_MARGIN_NOT_FINITE", "grossMargin", { grossMargin: Number.NaN }],
    ["GROSS_MARGIN_NOT_FINITE", "grossMargin", { grossMargin: Number.POSITIVE_INFINITY }],
    ["ADDITIONAL_COSTS_NEGATIVE", "additionalCosts", { additionalCosts: -1 }],
    ["ADDITIONAL_COSTS_NOT_FINITE", "additionalCosts", { additionalCosts: Number.NaN }],
    [
      "ADDITIONAL_COSTS_NOT_FINITE",
      "additionalCosts",
      { additionalCosts: Number.NEGATIVE_INFINITY },
    ],
  ] as const)("returns %s for an invalid %s", (code, field, override) => {
    expect(calculateCampaignScenario({ ...canonicalInput, ...override })).toEqual({
      errors: [{ code, field, kind: "validation" }],
      ok: false,
    });
  });

  it("returns all independent input errors in field order", () => {
    expect(
      calculateCampaignScenario({
        adSpend: -1,
        cpc: 0,
        conversionRate: 2,
        averageOrderValue: -1,
        grossMargin: 2,
        additionalCosts: -1,
      }),
    ).toEqual({
      errors: [
        { code: "AD_SPEND_NEGATIVE", field: "adSpend", kind: "validation" },
        { code: "CPC_NOT_POSITIVE", field: "cpc", kind: "validation" },
        {
          code: "CONVERSION_RATE_OUT_OF_RANGE",
          field: "conversionRate",
          kind: "validation",
        },
        {
          code: "AVERAGE_ORDER_VALUE_NEGATIVE",
          field: "averageOrderValue",
          kind: "validation",
        },
        { code: "GROSS_MARGIN_OUT_OF_RANGE", field: "grossMargin", kind: "validation" },
        {
          code: "ADDITIONAL_COSTS_NEGATIVE",
          field: "additionalCosts",
          kind: "validation",
        },
      ],
      ok: false,
    });
  });

  it.each([
    {
      input: { ...canonicalInput, adSpend: Number.MAX_VALUE, additionalCosts: Number.MAX_VALUE },
      name: "total costs overflow",
    },
    {
      input: {
        ...canonicalInput,
        adSpend: Number.MAX_VALUE,
        cpc: Number.MIN_VALUE,
      },
      name: "clicks overflow",
    },
    {
      input: {
        ...canonicalInput,
        adSpend: Number.MAX_VALUE,
        cpc: Number.MAX_VALUE / 2,
        conversionRate: 1,
        averageOrderValue: Number.MAX_VALUE,
      },
      name: "revenue overflow",
    },
  ])("rejects $name without exposing Infinity", ({ input }) => {
    expect(calculateCampaignScenario(input)).toEqual({
      errors: [{ code: "RESULT_NOT_FINITE", field: "form", kind: "domain" }],
      ok: false,
    });
  });

  it("rejects numeric underflow that would turn a positive causal value into zero", () => {
    expect(
      calculateCampaignScenario({
        ...canonicalInput,
        adSpend: Number.MIN_VALUE,
        cpc: Number.MAX_VALUE,
      }),
    ).toEqual({
      errors: [{ code: "RESULT_OUT_OF_RANGE", field: "form", kind: "domain" }],
      ok: false,
    });
  });
});
