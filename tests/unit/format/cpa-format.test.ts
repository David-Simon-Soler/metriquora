import { describe, expect, it } from "vitest";

import { formatCpaAmount } from "@/lib/format/cpa-format";

describe("CPA presentation formatting", () => {
  it("formats EUR with exactly two decimal places", () => {
    expect(formatCpaAmount(50).replace(/\s/g, " ")).toBe("50,00 €");
  });
});
