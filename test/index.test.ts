import { describe, expect, it } from "vitest";

import { roundTo } from "../src/index.js";

describe("roundTo", () => {
  it.each([
    [1.005, 2, 1.01],
    [1234.5, -2, 1200],
    [12.6, 0, 13],
    [1.23e21, 1, 1.23e21],
  ])("rounds %s to %s places", (value, digits, expected) => {
    expect(roundTo(value, digits)).toBe(expected);
  });

  it("defaults to whole numbers", () => {
    expect(roundTo(2.6)).toBe(3);
  });

  it.each([Number.NaN, Number.POSITIVE_INFINITY, Number.NEGATIVE_INFINITY])(
    "preserves %s",
    (value) => {
      expect(Object.is(roundTo(value), value)).toBe(true);
    },
  );

  it.each([-309, 309, 1.5, Number.NaN])("rejects digits %s", (digits) => {
    expect(() => roundTo(1, digits)).toThrow(
      new RangeError("digits must be an integer between -308 and 308"),
    );
  });
});
