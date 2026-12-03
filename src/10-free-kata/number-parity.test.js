import { describe, expect, it } from "vitest";
import { isEven } from "./number-parity.js";

describe("isEven", () => {
  it("reconoce números pares positivos y negativos", () => {
    expect(isEven(8)).toBe(true);
    expect(isEven(-4)).toBe(true);
  });

  it("reconoce el cero como par", () => {
    expect(isEven(0)).toBe(true);
  });

  it("rechaza números impares", () => {
    expect(isEven(3)).toBe(false);
    expect(isEven(-7)).toBe(false);
  });

  it("rechaza valores que no sean enteros seguros", () => {
    for (const value of [2.5, NaN, Infinity, "2", Number.MAX_SAFE_INTEGER + 1]) {
      expect(() => isEven(value)).toThrow(TypeError);
    }
  });
});
