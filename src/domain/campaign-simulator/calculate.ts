import type {
  CampaignSimulatorCalculationResult,
  CampaignSimulatorInput,
  CampaignSimulatorValue,
  DefinedMetric,
} from "@/domain/campaign-simulator/types";
import { validateCampaignSimulatorInput } from "@/domain/campaign-simulator/validation";

function defined(value: number): DefinedMetric {
  return { status: "defined", value };
}

function hasUnderflowed(product: number, factors: number[]): boolean {
  return product === 0 && factors.every((factor) => factor > 0);
}

function definedMetricsAreFinite(value: CampaignSimulatorValue): boolean {
  return [value.roas, value.cpa, value.roi, value.breakEvenRoas].every(
    (metric) => metric.status === "notApplicable" || Number.isFinite(metric.value),
  );
}

export function calculateCampaignScenario(
  input: CampaignSimulatorInput,
): CampaignSimulatorCalculationResult {
  const errors = validateCampaignSimulatorInput(input);

  if (errors.length > 0) return { errors, ok: false };

  const clicks = input.adSpend / input.cpc;
  const expectedConversions = clicks * input.conversionRate;
  const revenue = expectedConversions * input.averageOrderValue;
  const grossProfit = revenue * input.grossMargin;
  const totalCosts = input.adSpend + input.additionalCosts;
  const profit = grossProfit - totalCosts;

  const derivedValues = [
    clicks,
    expectedConversions,
    revenue,
    grossProfit,
    totalCosts,
    profit,
  ];

  if (!derivedValues.every(Number.isFinite)) {
    return {
      errors: [{ code: "RESULT_NOT_FINITE", field: "form", kind: "domain" }],
      ok: false,
    };
  }

  if (
    hasUnderflowed(clicks, [input.adSpend]) ||
    hasUnderflowed(expectedConversions, [clicks, input.conversionRate]) ||
    hasUnderflowed(revenue, [expectedConversions, input.averageOrderValue]) ||
    hasUnderflowed(grossProfit, [revenue, input.grossMargin])
  ) {
    return {
      errors: [{ code: "RESULT_OUT_OF_RANGE", field: "form", kind: "domain" }],
      ok: false,
    };
  }

  const value: CampaignSimulatorValue = {
    clicks,
    expectedConversions,
    revenue,
    grossProfit,
    totalCosts,
    profit,
    roas:
      input.adSpend === 0
        ? { reason: "AD_SPEND_ZERO", status: "notApplicable" }
        : defined(revenue / input.adSpend),
    cpa:
      expectedConversions === 0
        ? { reason: "EXPECTED_CONVERSIONS_ZERO", status: "notApplicable" }
        : defined(input.adSpend / expectedConversions),
    roi:
      totalCosts === 0
        ? { reason: "TOTAL_COSTS_ZERO", status: "notApplicable" }
        : defined(profit / totalCosts),
    breakEvenRoas:
      input.adSpend === 0
        ? { reason: "AD_SPEND_ZERO", status: "notApplicable" }
        : input.grossMargin === 0
          ? { reason: "GROSS_MARGIN_ZERO", status: "notApplicable" }
          : defined(totalCosts / (input.adSpend * input.grossMargin)),
  };

  if (!definedMetricsAreFinite(value)) {
    return {
      errors: [{ code: "RESULT_NOT_FINITE", field: "form", kind: "domain" }],
      ok: false,
    };
  }

  return { ok: true, value };
}
