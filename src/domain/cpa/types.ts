import type { CalculationResult } from "@/domain/shared/calculation-result";

export type CpaInput = {
  adSpend: number;
  conversions: number;
};

export type CpaValue = {
  costPerAcquisition: number;
};

export type CpaValidationErrorCode =
  | "AD_SPEND_NEGATIVE"
  | "AD_SPEND_NOT_FINITE"
  | "CONVERSIONS_NEGATIVE"
  | "CONVERSIONS_NOT_FINITE"
  | "CONVERSIONS_NOT_INTEGER"
  | "CONVERSIONS_ZERO";

export type CpaValidationError = {
  code: CpaValidationErrorCode;
  field: "adSpend" | "conversions";
  kind: "validation";
};

export type CpaDomainError = {
  code: "RESULT_NOT_FINITE";
  field: "form";
  kind: "domain";
};

export type CpaError = CpaDomainError | CpaValidationError;

export type CpaCalculationResult = CalculationResult<CpaValue, CpaError>;
