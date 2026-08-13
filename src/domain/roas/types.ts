export type RoasInput = {
  adSpend: number;
  revenue: number;
};

export type RoasValue = {
  ratio: number;
};

export type RoasErrorCode =
  | "AD_SPEND_NEGATIVE"
  | "AD_SPEND_NOT_FINITE"
  | "AD_SPEND_ZERO"
  | "REVENUE_NEGATIVE"
  | "REVENUE_NOT_FINITE"
  | "RESULT_NOT_FINITE";

export type RoasError = {
  code: RoasErrorCode;
  field: "adSpend" | "form" | "revenue";
};

export type RoasCalculationResult =
  | { ok: true; value: RoasValue }
  | { errors: RoasError[]; ok: false };
