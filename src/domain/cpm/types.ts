import type { CalculationResult } from "@/domain/shared/calculation-result";

export type CpmInput = { adSpend: number; impressions: number };
export type CpmValue = { costPerMille: number };

export type CpmValidationErrorCode =
  | "AD_SPEND_NEGATIVE"
  | "AD_SPEND_NOT_FINITE"
  | "IMPRESSIONS_NEGATIVE"
  | "IMPRESSIONS_NOT_FINITE"
  | "IMPRESSIONS_NOT_INTEGER"
  | "IMPRESSIONS_ZERO";

export type CpmValidationError = {
  code: CpmValidationErrorCode;
  field: "adSpend" | "impressions";
  kind: "validation";
};

export type CpmDomainError = { code: "RESULT_NOT_FINITE"; field: "form"; kind: "domain" };
export type CpmError = CpmDomainError | CpmValidationError;
export type CpmCalculationResult = CalculationResult<CpmValue, CpmError>;
