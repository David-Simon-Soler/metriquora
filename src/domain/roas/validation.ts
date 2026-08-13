import type { RoasInput, RoasValidationError } from "@/domain/roas/types";

export function validateRoasInput(input: RoasInput): RoasValidationError[] {
  const errors: RoasValidationError[] = [];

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
  } else if (input.adSpend === 0) {
    errors.push({
      code: "AD_SPEND_ZERO",
      field: "adSpend",
      kind: "validation",
    });
  }

  if (!Number.isFinite(input.revenue)) {
    errors.push({
      code: "REVENUE_NOT_FINITE",
      field: "revenue",
      kind: "validation",
    });
  } else if (input.revenue < 0) {
    errors.push({
      code: "REVENUE_NEGATIVE",
      field: "revenue",
      kind: "validation",
    });
  }

  return errors;
}
