import type {
  CampaignSimulatorInput,
  CampaignSimulatorValidationError,
} from "@/domain/campaign-simulator/types";

export function validateCampaignSimulatorInput(
  input: CampaignSimulatorInput,
): CampaignSimulatorValidationError[] {
  const errors: CampaignSimulatorValidationError[] = [];

  if (!Number.isFinite(input.adSpend)) {
    errors.push({ code: "AD_SPEND_NOT_FINITE", field: "adSpend", kind: "validation" });
  } else if (input.adSpend < 0) {
    errors.push({ code: "AD_SPEND_NEGATIVE", field: "adSpend", kind: "validation" });
  }

  if (!Number.isFinite(input.cpc)) {
    errors.push({ code: "CPC_NOT_FINITE", field: "cpc", kind: "validation" });
  } else if (input.cpc <= 0) {
    errors.push({ code: "CPC_NOT_POSITIVE", field: "cpc", kind: "validation" });
  }

  if (!Number.isFinite(input.conversionRate)) {
    errors.push({
      code: "CONVERSION_RATE_NOT_FINITE",
      field: "conversionRate",
      kind: "validation",
    });
  } else if (input.conversionRate < 0 || input.conversionRate > 1) {
    errors.push({
      code: "CONVERSION_RATE_OUT_OF_RANGE",
      field: "conversionRate",
      kind: "validation",
    });
  }

  if (!Number.isFinite(input.averageOrderValue)) {
    errors.push({
      code: "AVERAGE_ORDER_VALUE_NOT_FINITE",
      field: "averageOrderValue",
      kind: "validation",
    });
  } else if (input.averageOrderValue < 0) {
    errors.push({
      code: "AVERAGE_ORDER_VALUE_NEGATIVE",
      field: "averageOrderValue",
      kind: "validation",
    });
  }

  if (!Number.isFinite(input.grossMargin)) {
    errors.push({
      code: "GROSS_MARGIN_NOT_FINITE",
      field: "grossMargin",
      kind: "validation",
    });
  } else if (input.grossMargin < 0 || input.grossMargin > 1) {
    errors.push({
      code: "GROSS_MARGIN_OUT_OF_RANGE",
      field: "grossMargin",
      kind: "validation",
    });
  }

  if (!Number.isFinite(input.additionalCosts)) {
    errors.push({
      code: "ADDITIONAL_COSTS_NOT_FINITE",
      field: "additionalCosts",
      kind: "validation",
    });
  } else if (input.additionalCosts < 0) {
    errors.push({
      code: "ADDITIONAL_COSTS_NEGATIVE",
      field: "additionalCosts",
      kind: "validation",
    });
  }

  return errors;
}
