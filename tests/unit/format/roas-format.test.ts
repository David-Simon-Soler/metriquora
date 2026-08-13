import { describe, expect, it } from "vitest";

import { formatRoasMultiple } from "@/lib/format/roas-format";

describe("ROAS presentation formatting", () => {
  it("formats the ratio with two decimal places", () => {
    expect(formatRoasMultiple(4)).toBe("4,00");
  });
});
