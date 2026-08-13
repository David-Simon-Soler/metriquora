import type { CalculationResult } from "@/domain/shared/calculation-result";

export type CtrInput = { clicks: number; impressions: number };
export type CtrValue = { rate: number };

export type CtrValidationErrorCode =
  | "CLICKS_EXCEED_IMPRESSIONS"
  | "CLICKS_NEGATIVE"
  | "CLICKS_NOT_FINITE"
  | "CLICKS_NOT_INTEGER"
  | "IMPRESSIONS_NEGATIVE"
  | "IMPRESSIONS_NOT_FINITE"
  | "IMPRESSIONS_NOT_INTEGER"
  | "IMPRESSIONS_ZERO";

export type CtrValidationError = {
  code: CtrValidationErrorCode;
  field: "clicks" | "impressions";
  kind: "validation";
};

export type CtrDomainError = { code: "RESULT_NOT_FINITE"; field: "form"; kind: "domain" };
export type CtrError = CtrDomainError | CtrValidationError;
export type CtrCalculationResult = CalculationResult<CtrValue, CtrError>;
