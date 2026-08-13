import { describe, expect, it } from "vitest";

import {
  formatEsNumber,
  formatExpectedCount,
  formatEuroAmount,
  formatFixedEuroAmount,
  formatFixedPercentage,
  formatPercentage,
} from "@/lib/format/es-format";

describe("shared es-ES presentation formatting", () => {
  it("formats a plain number without forcing trailing zeroes", () => {
    expect(formatEsNumber(1_000.5)).toBe("1000,5");
  });

  it("formats expected counts with readable grouping and up to two decimals", () => {
    expect(formatExpectedCount(2_000)).toBe("2.000");
    expect(formatExpectedCount(12.7)).toBe("12,7");
  });

  it("formats a fractional value as a percentage", () => {
    expect(formatPercentage(4).replace(/\s/g, " ")).toBe("400 %");
  });

  it("formats a metric percentage with exactly two decimal places", () => {
    expect(formatFixedPercentage(0.025).replace(/\s/g, " ")).toBe("2,50 %");
  });

  it("formats EUR in the presentation layer", () => {
    expect(formatEuroAmount(50).replace(/\s/g, " ")).toBe("50 €");
  });

  it("formats metric EUR with exactly two decimal places", () => {
    expect(formatFixedEuroAmount(50).replace(/\s/g, " ")).toBe("50,00 €");
  });

  it("does not expose negative zero in results", () => {
    expect(formatFixedEuroAmount(-0).replace(/\s/g, " ")).toBe("0,00 €");
    expect(formatFixedPercentage(-0).replace(/\s/g, " ")).toBe("0,00 %");
  });
});
