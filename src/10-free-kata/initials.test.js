import { describe, expect, it } from "vitest";
import { getInitials, formatInitials } from "./initials.js";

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

describe("formatInitials", () => {
  it("separa las iniciales con puntos y espacios", () => {
    expect(formatInitials("hola mundo")).toBe("H. M.");
    expect(formatInitials("JavaScript es divertido")).toBe("J. E. D.");
  });

  it("normaliza los espacios entre palabras", () => {
    expect(formatInitials("  hola\t mundo\n ")).toBe("H. M.");
  });

  it("conserva las tildes y los caracteres Unicode", () => {
    expect(formatInitials("ángel óscar")).toBe("Á. Ó.");
    expect(formatInitials("😀 mundo")).toBe("😀. M.");
  });

  it("admite una sola palabra y cadenas vacías", () => {
    expect(formatInitials("hola")).toBe("H.");
    expect(formatInitials("")).toBe("");
    expect(formatInitials(" \t\n ")).toBe("");
  });

  it("rechaza argumentos que no sean cadenas", () => {
    expect(() => formatInitials(undefined)).toThrow(TypeError);
    expect(() => formatInitials([])).toThrow(TypeError);
  });
});
