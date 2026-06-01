export function calculateIBW(gender, height) {
  const heightInInches = Number(height) / 2.54;
  const inchesOverFiveFeet = heightInInches - 60;
  const baseWeight = gender === "female" ? 45.5 : 50;
  return Number((baseWeight + 2.3 * inchesOverFiveFeet).toFixed(1));
}
