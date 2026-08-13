import type { CalculationResult } from "@/domain/shared/calculation-result";

export type CampaignSimulatorInput = {
  adSpend: number;
  cpc: number;
  conversionRate: number;
  averageOrderValue: number;
  grossMargin: number;
  additionalCosts: number;
};

export type DefinedMetric = { status: "defined"; value: number };

export type NotApplicableMetric<TReason extends string> = {
  reason: TReason;
  status: "notApplicable";
};

export type CampaignSimulatorValue = {
  clicks: number;
  expectedConversions: number;
  revenue: number;
  grossProfit: number;
  totalCosts: number;
  profit: number;
  roas: DefinedMetric | NotApplicableMetric<"AD_SPEND_ZERO">;
  cpa: DefinedMetric | NotApplicableMetric<"EXPECTED_CONVERSIONS_ZERO">;
  roi: DefinedMetric | NotApplicableMetric<"TOTAL_COSTS_ZERO">;
  breakEvenRoas:
    | DefinedMetric
    | NotApplicableMetric<"AD_SPEND_ZERO" | "GROSS_MARGIN_ZERO">;
};

export type CampaignSimulatorField =
  | "adSpend"
  | "cpc"
  | "conversionRate"
  | "averageOrderValue"
  | "grossMargin"
  | "additionalCosts";

export type CampaignSimulatorValidationErrorCode =
  | "AD_SPEND_NEGATIVE"
  | "AD_SPEND_NOT_FINITE"
  | "CPC_NOT_FINITE"
  | "CPC_NOT_POSITIVE"
  | "CONVERSION_RATE_NOT_FINITE"
  | "CONVERSION_RATE_OUT_OF_RANGE"
  | "AVERAGE_ORDER_VALUE_NEGATIVE"
  | "AVERAGE_ORDER_VALUE_NOT_FINITE"
  | "GROSS_MARGIN_NOT_FINITE"
  | "GROSS_MARGIN_OUT_OF_RANGE"
  | "ADDITIONAL_COSTS_NEGATIVE"
  | "ADDITIONAL_COSTS_NOT_FINITE";

export type CampaignSimulatorValidationError = {
  code: CampaignSimulatorValidationErrorCode;
  field: CampaignSimulatorField;
  kind: "validation";
};

export type CampaignSimulatorDomainError = {
  code: "RESULT_NOT_FINITE" | "RESULT_OUT_OF_RANGE";
  field: "form";
  kind: "domain";
};

export type CampaignSimulatorError =
  | CampaignSimulatorDomainError
  | CampaignSimulatorValidationError;

export type CampaignSimulatorCalculationResult = CalculationResult<
  CampaignSimulatorValue,
  CampaignSimulatorError
>;
