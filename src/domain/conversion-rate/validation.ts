import type {
  ConversionRateInput,
  ConversionRateValidationError,
} from "@/domain/conversion-rate/types";

export function validateConversionRateInput(
  input: ConversionRateInput,
): ConversionRateValidationError[] {
  const errors: ConversionRateValidationError[] = [];
  let conversionsValid = true;
  let clicksValid = true;

  if (!Number.isFinite(input.conversions)) {
    errors.push({ code: "CONVERSIONS_NOT_FINITE", field: "conversions", kind: "validation" });
    conversionsValid = false;
  } else if (input.conversions < 0) {
    errors.push({ code: "CONVERSIONS_NEGATIVE", field: "conversions", kind: "validation" });
    conversionsValid = false;
  } else if (!Number.isInteger(input.conversions)) {
    errors.push({ code: "CONVERSIONS_NOT_INTEGER", field: "conversions", kind: "validation" });
    conversionsValid = false;
  }

  if (!Number.isFinite(input.clicks)) {
    errors.push({ code: "CLICKS_NOT_FINITE", field: "clicks", kind: "validation" });
    clicksValid = false;
  } else if (input.clicks < 0) {
    errors.push({ code: "CLICKS_NEGATIVE", field: "clicks", kind: "validation" });
    clicksValid = false;
  } else if (input.clicks === 0) {
    errors.push({ code: "CLICKS_ZERO", field: "clicks", kind: "validation" });
    clicksValid = false;
  } else if (!Number.isInteger(input.clicks)) {
    errors.push({ code: "CLICKS_NOT_INTEGER", field: "clicks", kind: "validation" });
    clicksValid = false;
  }

  if (conversionsValid && clicksValid && input.conversions > input.clicks) {
    errors.push({ code: "CONVERSIONS_EXCEED_CLICKS", field: "conversions", kind: "validation" });
  }

  return errors;
}
