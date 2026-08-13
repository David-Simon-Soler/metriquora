import { describe, expect, it } from "vitest";

import { parseEsPercentage } from "@/lib/parsing/parse-es-percentage";

describe("parseEsPercentage", () => {
  it.each([
    ["5", 0.05],
    ["5,5", 0.055],
    ["5.5", 0.055],
    ["100", 1],
    ["0", 0],
  ])("normalizes human percentage %s to fraction %s", (input, value) => {
    expect(parseEsPercentage(input)).toEqual({ ok: true, value });
  });

  it.each(["", "5,5,5", "1,000.50", "porcentaje"])(
    "preserves parser errors for %j",
    (input) => {
      expect(parseEsPercentage(input).ok).toBe(false);
    },
  );
});
