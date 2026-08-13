import type { CpcCalculationResult, CpcInput } from "@/domain/cpc/types";
import { validateCpcInput } from "@/domain/cpc/validation";

export function calculateCpc(input: CpcInput): CpcCalculationResult {
  const errors = validateCpcInput(input);

  if (errors.length > 0) return { errors, ok: false };

  const costPerClick = input.adSpend / input.clicks;

  if (!Number.isFinite(costPerClick)) {
    return { errors: [{ code: "RESULT_NOT_FINITE", field: "form", kind: "domain" }], ok: false };
  }

  return { ok: true, value: { costPerClick } };
}
