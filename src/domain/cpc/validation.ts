import type { CpcInput, CpcValidationError } from "@/domain/cpc/types";

export function validateCpcInput(input: CpcInput): CpcValidationError[] {
  const errors: CpcValidationError[] = [];

  if (!Number.isFinite(input.adSpend)) {
    errors.push({ code: "AD_SPEND_NOT_FINITE", field: "adSpend", kind: "validation" });
  } else if (input.adSpend < 0) {
    errors.push({ code: "AD_SPEND_NEGATIVE", field: "adSpend", kind: "validation" });
  }

  if (!Number.isFinite(input.clicks)) {
    errors.push({ code: "CLICKS_NOT_FINITE", field: "clicks", kind: "validation" });
  } else if (input.clicks < 0) {
    errors.push({ code: "CLICKS_NEGATIVE", field: "clicks", kind: "validation" });
  } else if (input.clicks === 0) {
    errors.push({ code: "CLICKS_ZERO", field: "clicks", kind: "validation" });
  } else if (!Number.isInteger(input.clicks)) {
    errors.push({ code: "CLICKS_NOT_INTEGER", field: "clicks", kind: "validation" });
  }

  return errors;
}
