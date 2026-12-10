export function countMultiples(numbers, divisor) {
  if (!Array.isArray(numbers) || !Array.from(numbers).every(Number.isSafeInteger)) {
    throw new TypeError("countMultiples: se esperaba un array de enteros seguros");
  }

  if (!Number.isSafeInteger(divisor) || divisor === 0) {
    throw new TypeError("countMultiples: el divisor debe ser un entero seguro distinto de cero");
  }

  return numbers.filter(number => number % divisor === 0).length;
}
