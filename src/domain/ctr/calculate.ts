import type { CtrCalculationResult, CtrInput } from "@/domain/ctr/types";
import { validateCtrInput } from "@/domain/ctr/validation";

export function calculateCtr(input: CtrInput): CtrCalculationResult {
  const errors = validateCtrInput(input);

  if (errors.length > 0) return { errors, ok: false };

  const rate = input.clicks / input.impressions;

  if (!Number.isFinite(rate)) {
    return { errors: [{ code: "RESULT_NOT_FINITE", field: "form", kind: "domain" }], ok: false };
  }

  return { ok: true, value: { rate } };
}
