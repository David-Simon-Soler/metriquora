import type {
  RoasCalculationResult,
  RoasInput,
} from "@/domain/roas/types";
import { validateRoasInput } from "@/domain/roas/validation";

export function calculateRoas(input: RoasInput): RoasCalculationResult {
  const errors = validateRoasInput(input);

  if (errors.length > 0) {
    return { errors, ok: false };
  }

  const ratio = input.revenue / input.adSpend;

  if (!Number.isFinite(ratio)) {
    return {
      errors: [{ code: "RESULT_NOT_FINITE", field: "form", kind: "domain" }],
      ok: false,
    };
  }

  return { ok: true, value: { ratio } };
}
