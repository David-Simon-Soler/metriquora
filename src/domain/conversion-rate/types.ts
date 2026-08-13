import type { CalculationResult } from "@/domain/shared/calculation-result";

export type ConversionRateInput = { clicks: number; conversions: number };
export type ConversionRateValue = { rate: number };

export type ConversionRateValidationErrorCode =
  | "CLICKS_NEGATIVE"
  | "CLICKS_NOT_FINITE"
  | "CLICKS_NOT_INTEGER"
  | "CLICKS_ZERO"
  | "CONVERSIONS_EXCEED_CLICKS"
  | "CONVERSIONS_NEGATIVE"
  | "CONVERSIONS_NOT_FINITE"
  | "CONVERSIONS_NOT_INTEGER";

export type ConversionRateValidationError = {
  code: ConversionRateValidationErrorCode;
  field: "clicks" | "conversions";
  kind: "validation";
};

export type ConversionRateDomainError = {
  code: "RESULT_NOT_FINITE";
  field: "form";
  kind: "domain";
};

export type ConversionRateError = ConversionRateDomainError | ConversionRateValidationError;
export type ConversionRateCalculationResult = CalculationResult<ConversionRateValue, ConversionRateError>;
