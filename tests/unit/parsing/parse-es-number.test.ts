import { describe, expect, it } from "vitest";

import { parseEsNumber } from "@/lib/parsing/parse-es-number";

describe("parseEsNumber", () => {
  it.each([
    ["1000", 1_000],
    ["1000,50", 1_000.5],
    ["1000.50", 1_000.5],
    ["1.000,50", 1_000.5],
    ["1 000,50", 1_000.5],
    ["1\u00a0000,50", 1_000.5],
    ["1.000", 1_000],
    ["1,000", 1],
    ["-10,5", -10.5],
    ["  42  ", 42],
  ])("parses %s as %s", (input, expected) => {
    expect(parseEsNumber(input)).toEqual({ ok: true, value: expected });
  });

  it.each([
    "",
    "   ",
    "abc",
    "1,2,3",
    "1.000.50",
    "1,000.50",
    "1 00,50",
    "1 000.50",
    "1000,",
    ".5",
    "--10",
    "Infinity",
  ])("rejects invalid input %j", (input) => {
    expect(parseEsNumber(input).ok).toBe(false);
  });
});
