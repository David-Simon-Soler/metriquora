import { describe, expect, it } from "vitest";

import {
  formatEsNumber,
  formatEuroAmount,
  formatPercentage,
} from "@/lib/format/es-format";

describe("shared es-ES presentation formatting", () => {
  it("formats a plain number without forcing trailing zeroes", () => {
    expect(formatEsNumber(1_000.5)).toBe("1000,5");
  });

  it("formats a fractional value as a percentage", () => {
    expect(formatPercentage(4).replace(/\s/g, " ")).toBe("400 %");
  });

  it("formats EUR in the presentation layer", () => {
    expect(formatEuroAmount(50).replace(/\s/g, " ")).toBe("50 €");
  });
});
