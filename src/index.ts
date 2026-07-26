/** Round a number to a requested count of decimal places. */
export function roundTo(value: number, digits = 0): number {
  if (!Number.isInteger(digits) || digits < -308 || digits > 308) {
    throw new RangeError("digits must be an integer between -308 and 308");
  }

  if (!Number.isFinite(value)) {
    return value;
  }

  const [coefficient, exponent = "0"] = value.toString().split("e");
  const shifted = Number(`${coefficient}e${Number(exponent) + digits}`);
  const rounded = Math.round(shifted);
  const [roundedCoefficient, roundedExponent = "0"] = rounded
    .toString()
    .split("e");
  return Number(`${roundedCoefficient}e${Number(roundedExponent) - digits}`);
}
