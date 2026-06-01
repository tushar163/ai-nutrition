export const ACTIVITY_FACTORS = {
  sedentary: 1.2,
  light: 1.375,
  moderate: 1.55,
  active: 1.725,
};

export function calculateTDEE(bmr, activityLevel = "moderate") {
  return Math.round(Number(bmr) * (ACTIVITY_FACTORS[activityLevel] || 1.55));
}
