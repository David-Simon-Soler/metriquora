import type { CpmInput, CpmValidationError } from "@/domain/cpm/types";

export function validateCpmInput(input: CpmInput): CpmValidationError[] {
  const errors: CpmValidationError[] = [];

  if (!Number.isFinite(input.adSpend)) {
    errors.push({ code: "AD_SPEND_NOT_FINITE", field: "adSpend", kind: "validation" });
  } else if (input.adSpend < 0) {
    errors.push({ code: "AD_SPEND_NEGATIVE", field: "adSpend", kind: "validation" });
  }

  if (!Number.isFinite(input.impressions)) {
    errors.push({ code: "IMPRESSIONS_NOT_FINITE", field: "impressions", kind: "validation" });
  } else if (input.impressions < 0) {
    errors.push({ code: "IMPRESSIONS_NEGATIVE", field: "impressions", kind: "validation" });
  } else if (input.impressions === 0) {
    errors.push({ code: "IMPRESSIONS_ZERO", field: "impressions", kind: "validation" });
  } else if (!Number.isInteger(input.impressions)) {
    errors.push({ code: "IMPRESSIONS_NOT_INTEGER", field: "impressions", kind: "validation" });
  }

  return errors;
}
