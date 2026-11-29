/**
 * Determina si un entero seguro es el cubo de otro entero.
 */
export function isPerfectCube(number) {
  if (!Number.isSafeInteger(number)) {
    return false;
  }

  const root = Math.round(Math.cbrt(number));
  return root ** 3 === number;
}
