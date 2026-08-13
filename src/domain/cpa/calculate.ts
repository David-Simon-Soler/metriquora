import type { CpaCalculationResult, CpaInput } from "@/domain/cpa/types";
import { validateCpaInput } from "@/domain/cpa/validation";

export function calculateCpa(input: CpaInput): CpaCalculationResult {
  const errors = validateCpaInput(input);

  if (errors.length > 0) {
    return { errors, ok: false };
  }

  const costPerAcquisition = input.adSpend / input.conversions;

  if (!Number.isFinite(costPerAcquisition)) {
    return {
      errors: [{ code: "RESULT_NOT_FINITE", field: "form", kind: "domain" }],
      ok: false,
    };
  }

  return { ok: true, value: { costPerAcquisition } };
}
