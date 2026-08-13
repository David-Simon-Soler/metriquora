import type { CpaInput, CpaValidationError } from "@/domain/cpa/types";

export function validateCpaInput(input: CpaInput): CpaValidationError[] {
  const errors: CpaValidationError[] = [];

  if (!Number.isFinite(input.adSpend)) {
    errors.push({
      code: "AD_SPEND_NOT_FINITE",
      field: "adSpend",
      kind: "validation",
    });
  } else if (input.adSpend < 0) {
    errors.push({
      code: "AD_SPEND_NEGATIVE",
      field: "adSpend",
      kind: "validation",
    });
  }

  if (!Number.isFinite(input.conversions)) {
    errors.push({
      code: "CONVERSIONS_NOT_FINITE",
      field: "conversions",
      kind: "validation",
    });
  } else if (input.conversions < 0) {
    errors.push({
      code: "CONVERSIONS_NEGATIVE",
      field: "conversions",
      kind: "validation",
    });
  } else if (input.conversions === 0) {
    errors.push({
      code: "CONVERSIONS_ZERO",
      field: "conversions",
      kind: "validation",
    });
  } else if (!Number.isInteger(input.conversions)) {
    errors.push({
      code: "CONVERSIONS_NOT_INTEGER",
      field: "conversions",
      kind: "validation",
    });
  }

  return errors;
}
