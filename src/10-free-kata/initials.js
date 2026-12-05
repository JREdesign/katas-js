export function getInitials(text) {
  if (typeof text !== "string") {
    throw new TypeError("getInitials: se esperaba una cadena de texto");
  }

  return text.trim().split(/\s+/)
    .filter(Boolean)
    .map(word => Array.from(word)[0].toUpperCase())
    .join("");
}
