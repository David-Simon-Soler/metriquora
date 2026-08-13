import type { CalculationResult } from "@/domain/shared/calculation-result";

export type CpcInput = { adSpend: number; clicks: number };
export type CpcValue = { costPerClick: number };

export type CpcValidationErrorCode =
  | "AD_SPEND_NEGATIVE"
  | "AD_SPEND_NOT_FINITE"
  | "CLICKS_NEGATIVE"
  | "CLICKS_NOT_FINITE"
  | "CLICKS_NOT_INTEGER"
  | "CLICKS_ZERO";

export type CpcValidationError = {
  code: CpcValidationErrorCode;
  field: "adSpend" | "clicks";
  kind: "validation";
};

export type CpcDomainError = {
  code: "RESULT_NOT_FINITE";
  field: "form";
  kind: "domain";
};

export type CpcError = CpcDomainError | CpcValidationError;
export type CpcCalculationResult = CalculationResult<CpcValue, CpcError>;
