export function isEven(number) {
  if (!Number.isSafeInteger(number)) {
    throw new TypeError("Se esperaba un número entero seguro");
  }

  return number % 2 === 0;
}

export function isOdd(number) {
  return !isEven(number);
}
