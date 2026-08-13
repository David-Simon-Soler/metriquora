import type {
  ConversionRateCalculationResult,
  ConversionRateInput,
} from "@/domain/conversion-rate/types";
import { validateConversionRateInput } from "@/domain/conversion-rate/validation";

export function calculateConversionRate(
  input: ConversionRateInput,
): ConversionRateCalculationResult {
  const errors = validateConversionRateInput(input);

  if (errors.length > 0) return { errors, ok: false };

  const rate = input.conversions / input.clicks;

  if (!Number.isFinite(rate)) {
    return { errors: [{ code: "RESULT_NOT_FINITE", field: "form", kind: "domain" }], ok: false };
  }

  return { ok: true, value: { rate } };
}
