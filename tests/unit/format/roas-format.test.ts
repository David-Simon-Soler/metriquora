import { describe, expect, it } from "vitest";

import {
  formatEuroAmount,
  formatRoasMultiple,
  formatRoasPercentage,
} from "@/lib/format/roas-format";

describe("ROAS presentation formatting", () => {
  it("formats the ratio with two decimal places", () => {
    expect(formatRoasMultiple(4)).toBe("4,00");
  });

  it("formats the ratio as an informational percentage", () => {
    expect(formatRoasPercentage(4).replace(/\s/g, " ")).toBe("400 %");
  });

  it("formats EUR only in the presentation layer", () => {
    expect(formatEuroAmount(4).replace(/\s/g, " ")).toBe("4 €");
  });
});
