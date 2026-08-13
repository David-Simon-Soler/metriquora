import type { CalculationResult } from "@/domain/shared/calculation-result";

export type RoasInput = {
  adSpend: number;
  revenue: number;
};

export type RoasValue = {
  ratio: number;
};

export type RoasValidationErrorCode =
  | "AD_SPEND_NEGATIVE"
  | "AD_SPEND_NOT_FINITE"
  | "AD_SPEND_ZERO"
  | "REVENUE_NEGATIVE"
  | "REVENUE_NOT_FINITE";

export type RoasValidationError = {
  code: RoasValidationErrorCode;
  field: "adSpend" | "revenue";
  kind: "validation";
};

export type RoasDomainError = {
  code: "RESULT_NOT_FINITE";
  field: "form";
  kind: "domain";
};

export type RoasError = RoasDomainError | RoasValidationError;

export type RoasCalculationResult = CalculationResult<RoasValue, RoasError>;
