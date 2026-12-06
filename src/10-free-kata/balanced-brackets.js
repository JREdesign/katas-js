// Ignora el texto y comprueba que (), [] y {} se cierran en orden.
export function hasBalancedBrackets(text) {
  if (typeof text !== "string") {
    throw new TypeError("hasBalancedBrackets: text debe ser un string");
  }

  const closingByOpening = new Map([
    ["(", ")"],
    ["[", "]"],
    ["{", "}"],
  ]);
  const closingBrackets = new Set(closingByOpening.values());
  const pending = [];

  for (const char of text) {
    if (closingByOpening.has(char)) {
      pending.push(closingByOpening.get(char));
    } else if (closingBrackets.has(char) && pending.pop() !== char) {
      return false;
    }
  }

  return pending.length === 0;
}
