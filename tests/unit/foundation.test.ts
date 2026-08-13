import { describe, expect, it } from "vitest";

describe("unit test foundation", () => {
  it("runs deterministic TypeScript tests", () => {
    const humanPercentage = 15;
    const domainPercentage = humanPercentage / 100;

    expect(domainPercentage).toBe(0.15);
  });
});
