import { describe, expect, it } from "vitest";
import { hasBalancedBrackets } from "./balanced-brackets.js";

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
