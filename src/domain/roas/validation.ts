import type { RoasError, RoasInput } from "@/domain/roas/types";

export function validateRoasInput(input: RoasInput): RoasError[] {
  const errors: RoasError[] = [];

  if (!Number.isFinite(input.adSpend)) {
    errors.push({ code: "AD_SPEND_NOT_FINITE", field: "adSpend" });
  } else if (input.adSpend < 0) {
    errors.push({ code: "AD_SPEND_NEGATIVE", field: "adSpend" });
  } else if (input.adSpend === 0) {
    errors.push({ code: "AD_SPEND_ZERO", field: "adSpend" });
  }

  if (!Number.isFinite(input.revenue)) {
    errors.push({ code: "REVENUE_NOT_FINITE", field: "revenue" });
  } else if (input.revenue < 0) {
    errors.push({ code: "REVENUE_NEGATIVE", field: "revenue" });
  }

  return errors;
}
