import { describe, expect, it } from "vitest";
import { hasBalancedBrackets, maxBracketDepth } from "./balanced-brackets.js";

describe("hasBalancedBrackets", () => {
  it("acepta delimitadores anidados y consecutivos", () => {
    expect(hasBalancedBrackets("({[]})[]")).toBe(true);
  });

  it("ignora el texto que no es un delimitador", () => {
    expect(hasBalancedBrackets("suma([a, b])")).toBe(true);
    expect(hasBalancedBrackets("sin delimitadores")).toBe(true);
    expect(hasBalancedBrackets("")).toBe(true);
  });

  it("rechaza delimitadores cruzados", () => {
    expect(hasBalancedBrackets("([)]")).toBe(false);
  });

  it("rechaza aperturas y cierres sin pareja", () => {
    expect(hasBalancedBrackets("(()")).toBe(false);
    expect(hasBalancedBrackets("())")).toBe(false);
  });

  it("rechaza entradas que no son texto", () => {
    expect(() => hasBalancedBrackets(null)).toThrow(TypeError);
  });
});

describe("maxBracketDepth", () => {
  it("calcula la profundidad de delimitadores anidados", () => {
    expect(maxBracketDepth("({[]})")).toBe(3);
  });

  it("distingue delimitadores consecutivos de los anidados", () => {
    expect(maxBracketDepth("() [()] {}")).toBe(2);
  });

  it("devuelve cero cuando no hay delimitadores", () => {
    expect(maxBracketDepth("hola mundo")).toBe(0);
    expect(maxBracketDepth("")).toBe(0);
  });

  it("devuelve null si los delimitadores no están equilibrados", () => {
    expect(maxBracketDepth("([)]")).toBeNull();
    expect(maxBracketDepth("(()")).toBeNull();
    expect(maxBracketDepth("())")).toBeNull();
  });

  it("rechaza entradas que no son texto", () => {
    expect(() => maxBracketDepth(null)).toThrow(TypeError);
    expect(() => maxBracketDepth(42)).toThrow(TypeError);
  });
});
