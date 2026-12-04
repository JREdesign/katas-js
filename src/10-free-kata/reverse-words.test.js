import { describe, expect, it } from "vitest";
import { reverseWords, countWords, longestWord, shortestWord } from "./reverse-words.js";

describe("reverseWords", () => {
  it("invierte el orden de las palabras", () => {
    expect(reverseWords("Hola mundo JavaScript")).toBe("JavaScript mundo Hola");
  });

  it("normaliza espacios repetidos, saltos de línea y tabulaciones", () => {
    expect(reverseWords("  uno   dos\t tres\n")).toBe("tres dos uno");
  });

  it("admite una sola palabra y cadenas vacías", () => {
    expect(reverseWords("hola")).toBe("hola");
    expect(reverseWords("")).toBe("");
    expect(reverseWords(" \n\t ")).toBe("");
  });

  it("rechaza argumentos que no sean cadenas de texto", () => {
    expect(() => reverseWords(null)).toThrow(TypeError);
    expect(() => reverseWords(["hola", "mundo"])).toThrow(TypeError);
  });

  it("conserva las tildes y la puntuación de cada palabra", () => {
    expect(reverseWords("¡Hola, qué tal!")).toBe("tal! qué ¡Hola,");
  });

  it("conserva palabras repetidas y distingue mayúsculas", () => {
    expect(reverseWords("Sol sol Sol luna")).toBe("luna Sol sol Sol");
  });

  it("recupera el texto normalizado al invertirlo dos veces", () => {
    expect(reverseWords(reverseWords("  uno   dos\r\ntres "))).toBe("uno dos tres");
  });

  it("conserva emojis y caracteres no latinos", () => {
    expect(reverseWords("Hola 🌍 世界")).toBe("世界 🌍 Hola");
  });
});

describe("countWords", () => {
  it("cuenta las palabras de una cadena", () => {
    expect(countWords("Hola mundo JavaScript")).toBe(3);
    expect(countWords("una")).toBe(1);
  });

  it("ignora espacios repetidos, saltos de línea y tabulaciones", () => {
    expect(countWords("  uno   dos\t tres\n")).toBe(3);
  });

  it("devuelve cero en cadenas vacías o compuestas solo por espacios", () => {
    expect(countWords("")).toBe(0);
    expect(countWords(" \n\t ")).toBe(0);
  });

  it("rechaza argumentos que no sean cadenas de texto", () => {
    expect(() => countWords(undefined)).toThrow(TypeError);
    expect(() => countWords(42)).toThrow(TypeError);
  });

  it("cuenta palabras repetidas y con signos de puntuación", () => {
    expect(countWords("¡Hola, hola mundo!")).toBe(3);
  });

  it("reconoce espacios Unicode como separadores", () => {
    expect(countWords("uno\u00a0dos\u2003tres")).toBe(3);
  });

  it("mantiene el número de palabras después de invertirlas", () => {
    const text = "  JavaScript   es\t divertido ";
    expect(countWords(reverseWords(text))).toBe(countWords(text));
  });

  it("considera las palabras con guiones y apóstrofos como una unidad", () => {
    expect(countWords("teórico-práctico l'été")).toBe(2);
  });

  it("cuenta correctamente números y emojis separados por espacios", () => {
    expect(countWords("123 😀 456")).toBe(3);
  });

  it("devuelve cero cuando solo hay separadores Unicode", () => {
    expect(countWords("\u00a0\u2003\r\n")).toBe(0);
  });
});

describe("longestWord", () => {
  it("devuelve la palabra más larga", () => {
    expect(longestWord("Hola mundo JavaScript")).toBe("JavaScript");
  });

  it("conserva la primera palabra en caso de empate", () => {
    expect(longestWord("  casa\t luna\n sol ")).toBe("casa");
  });

  it("devuelve una cadena vacía si no hay palabras", () => {
    expect(longestWord("")).toBe("");
    expect(longestWord(" \n\t ")).toBe("");
  });

  it("cuenta los caracteres Unicode por puntos de código", () => {
    expect(longestWord("😀😀 sol")).toBe("sol");
  });

  it("rechaza argumentos que no sean cadenas", () => {
    expect(() => longestWord(null)).toThrow(TypeError);
    expect(() => longestWord(42)).toThrow(TypeError);
  });
});

describe("shortestWord", () => {
  it("devuelve la palabra más corta", () => {
    expect(shortestWord("JavaScript es divertido")).toBe("es");
  });

  it("conserva la primera palabra en caso de empate", () => {
    expect(shortestWord("  sol\t mar\n luna ")).toBe("sol");
  });

  it("admite una sola palabra y cadenas vacías", () => {
    expect(shortestWord("hola")).toBe("hola");
    expect(shortestWord("")).toBe("");
    expect(shortestWord(" \n\t ")).toBe("");
  });

  it("cuenta los caracteres Unicode por puntos de código", () => {
    expect(shortestWord("sol 😀😀")).toBe("😀😀");
  });

  it("rechaza argumentos que no sean cadenas", () => {
    expect(() => shortestWord(null)).toThrow(TypeError);
    expect(() => shortestWord(42)).toThrow(TypeError);
  });
});
