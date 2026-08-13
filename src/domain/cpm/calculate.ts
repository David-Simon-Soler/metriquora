import type { CpmCalculationResult, CpmInput } from "@/domain/cpm/types";
import { validateCpmInput } from "@/domain/cpm/validation";

export function calculateCpm(input: CpmInput): CpmCalculationResult {
  const errors = validateCpmInput(input);

  if (errors.length > 0) return { errors, ok: false };

  const costPerMille = (input.adSpend / input.impressions) * 1_000;

  if (!Number.isFinite(costPerMille)) {
    return { errors: [{ code: "RESULT_NOT_FINITE", field: "form", kind: "domain" }], ok: false };
  }

  return { ok: true, value: { costPerMille } };
}
