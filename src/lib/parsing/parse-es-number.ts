export type ParseEsNumberResult =
  | { ok: true; value: number }
  | { error: "EMPTY" | "INVALID_FORMAT"; ok: false };

const INTEGER_PATTERN = /^\d+$/;
const DECIMAL_COMMA_PATTERN = /^\d+,\d+$/;
const DECIMAL_DOT_PATTERN = /^\d+\.\d+$/;
const GROUPED_DOT_PATTERN = /^\d{1,3}(?:\.\d{3})+$/;
const GROUPED_SPACE_PATTERN = /^\d{1,3}(?: \d{3})+(?:,\d+)?$/;
const GROUPED_SPANISH_PATTERN = /^\d{1,3}(?:\.\d{3})+,\d+$/;

export function parseEsNumber(input: string): ParseEsNumberResult {
  const trimmed = input.trim().replace(/[\u00a0\u202f]/g, " ");

  if (trimmed.length === 0) {
    return { error: "EMPTY", ok: false };
  }

  const isNegative = trimmed.startsWith("-");
  const unsigned = isNegative ? trimmed.slice(1) : trimmed;

  if (unsigned.length === 0 || /[^\d., ]/.test(unsigned)) {
    return { error: "INVALID_FORMAT", ok: false };
  }

  let normalized: string | undefined;

  if (unsigned.includes(" ")) {
    if (GROUPED_SPACE_PATTERN.test(unsigned)) {
      normalized = unsigned.replaceAll(" ", "").replace(",", ".");
    }
  } else if (unsigned.includes(".") && unsigned.includes(",")) {
    if (GROUPED_SPANISH_PATTERN.test(unsigned)) {
      normalized = unsigned.replaceAll(".", "").replace(",", ".");
    }
  } else if (unsigned.includes(",")) {
    if (DECIMAL_COMMA_PATTERN.test(unsigned)) {
      normalized = unsigned.replace(",", ".");
    }
  } else if (unsigned.includes(".")) {
    if (GROUPED_DOT_PATTERN.test(unsigned)) {
      normalized = unsigned.replaceAll(".", "");
    } else if (DECIMAL_DOT_PATTERN.test(unsigned)) {
      normalized = unsigned;
    }
  } else if (INTEGER_PATTERN.test(unsigned)) {
    normalized = unsigned;
  }

  if (!normalized) {
    return { error: "INVALID_FORMAT", ok: false };
  }

  const value = Number(`${isNegative ? "-" : ""}${normalized}`);

  if (!Number.isFinite(value)) {
    return { error: "INVALID_FORMAT", ok: false };
  }

  return { ok: true, value };
}
