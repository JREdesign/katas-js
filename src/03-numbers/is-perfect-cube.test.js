import { describe, expect, it } from "vitest";
import { isPerfectCube } from "./is-perfect-cube.js";

describe("isPerfectCube", () => {
  it.each([-125, -27, -1, 0, 1, 8, 27, 125, 1000000])(
    "reconoce %s como cubo perfecto",
    (number) => {
      expect(isPerfectCube(number)).toBe(true);
    }
  );

  it.each([-26, 2, 9, 28, 124, 1.5, Number.MAX_SAFE_INTEGER])(
    "rechaza %s como cubo perfecto",
    (number) => {
      expect(isPerfectCube(number)).toBe(false);
    }
  );

  it.each([NaN, Infinity, -Infinity, "27", null, undefined, 2 ** 54])(
    "rechaza la entrada inválida %s",
    (value) => {
      expect(isPerfectCube(value)).toBe(false);
    }
  );
});
