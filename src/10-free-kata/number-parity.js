export function isEven(number) {
  if (!Number.isSafeInteger(number)) {
    throw new TypeError("Se esperaba un número entero seguro");
  }

  return number % 2 === 0;
}

export function isOdd(number) {
  return !isEven(number);
}

export function partitionByParity(numbers) {
  if (!Array.isArray(numbers)) {
    throw new TypeError("Se esperaba un array de números enteros");
  }

  const even = [];
  const odd = [];

  for (const number of numbers) {
    if (isEven(number)) {
      even.push(number);
    } else {
      odd.push(number);
    }
  }

  return { even, odd };
}
