import type { CtrInput, CtrValidationError } from "@/domain/ctr/types";

export function validateCtrInput(input: CtrInput): CtrValidationError[] {
  const errors: CtrValidationError[] = [];
  let clicksValid = true;
  let impressionsValid = true;

  if (!Number.isFinite(input.clicks)) {
    errors.push({ code: "CLICKS_NOT_FINITE", field: "clicks", kind: "validation" });
    clicksValid = false;
  } else if (input.clicks < 0) {
    errors.push({ code: "CLICKS_NEGATIVE", field: "clicks", kind: "validation" });
    clicksValid = false;
  } else if (!Number.isInteger(input.clicks)) {
    errors.push({ code: "CLICKS_NOT_INTEGER", field: "clicks", kind: "validation" });
    clicksValid = false;
  }

  if (!Number.isFinite(input.impressions)) {
    errors.push({ code: "IMPRESSIONS_NOT_FINITE", field: "impressions", kind: "validation" });
    impressionsValid = false;
  } else if (input.impressions < 0) {
    errors.push({ code: "IMPRESSIONS_NEGATIVE", field: "impressions", kind: "validation" });
    impressionsValid = false;
  } else if (input.impressions === 0) {
    errors.push({ code: "IMPRESSIONS_ZERO", field: "impressions", kind: "validation" });
    impressionsValid = false;
  } else if (!Number.isInteger(input.impressions)) {
    errors.push({ code: "IMPRESSIONS_NOT_INTEGER", field: "impressions", kind: "validation" });
    impressionsValid = false;
  }

  if (clicksValid && impressionsValid && input.clicks > input.impressions) {
    errors.push({ code: "CLICKS_EXCEED_IMPRESSIONS", field: "clicks", kind: "validation" });
  }

  return errors;
}
