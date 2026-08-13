import {
  parseEsNumber,
  type ParseEsNumberResult,
} from "@/lib/parsing/parse-es-number";

export function parseEsPercentage(input: string): ParseEsNumberResult {
  const parsed = parseEsNumber(input);

  if (!parsed.ok) return parsed;

  return { ok: true, value: parsed.value / 100 };
}
