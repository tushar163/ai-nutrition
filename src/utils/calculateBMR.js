export function calculateBMR({ gender, weight, height, age }) {
  const modifier = gender === "female" ? -161 : 5;
  return Math.round(
    10 * Number(weight) + 6.25 * Number(height) - 5 * Number(age) + modifier,
  );
}
