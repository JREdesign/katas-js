import { describe, expect, it } from "vitest";
import { getInitials } from "./initials.js";

describe("getInitials", () => {
  it("obtiene las iniciales en mayúsculas", () => {
    expect(getInitials("hola mundo")).toBe("HM");
    expect(getInitials("JavaScript es divertido")).toBe("JED");
  });

  it("ignora espacios repetidos, tabulaciones y saltos de línea", () => {
    expect(getInitials("  hola\t mundo\n ")).toBe("HM");
  });

  it("conserva las tildes y los caracteres Unicode", () => {
    expect(getInitials("ángel óscar")).toBe("ÁÓ");
    expect(getInitials("😀 mundo")).toBe("😀M");
  });

  it("admite una sola palabra y cadenas vacías", () => {
    expect(getInitials("hola")).toBe("H");
    expect(getInitials("")).toBe("");
    expect(getInitials(" \t\n ")).toBe("");
  });

  it("rechaza argumentos que no sean cadenas", () => {
    expect(() => getInitials(null)).toThrow(TypeError);
    expect(() => getInitials(42)).toThrow(TypeError);
  });
});
