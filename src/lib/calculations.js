import { calculateBMI, getBMICategory } from "@/utils/calculateBMI";
import { calculateBMR } from "@/utils/calculateBMR";
import { calculateIBW } from "@/utils/calculateIBW";
import { calculateTDEE } from "@/utils/calculateTDEE";
import { getTargetCalories } from "@/utils/calculateMacros";

export function calculateFitnessMetrics(profile) {
  const bmi = calculateBMI(profile.weight, profile.height);
  const ibw = calculateIBW(profile.gender, profile.height);
  const bmr = calculateBMR(profile);
  const tdee = calculateTDEE(bmr, profile.activityLevel);
  const targetCalories = getTargetCalories(tdee, profile.goal);

  return {
    bmi,
    bmiCategory: getBMICategory(bmi),
    ibw,
    bmr,
    tdee,
    targetCalories,
  };
}

export function validateProfile(profile = {}) {
  const errors = {};
  if (!profile.name || profile.name.trim().length < 2) errors.name = "Name is required.";
  if (!profile.age || Number(profile.age) < 13 || Number(profile.age) > 100) {
    errors.age = "Age must be between 13 and 100.";
  }
  if (!["male", "female"].includes(profile.gender)) errors.gender = "Select gender.";
  if (!profile.height || Number(profile.height) < 100 || Number(profile.height) > 250) {
    errors.height = "Height must be between 100 and 250 cm.";
  }
  if (!profile.weight || Number(profile.weight) < 30 || Number(profile.weight) > 250) {
    errors.weight = "Weight must be between 30 and 250 kg.";
  }
  if (!profile.goal) errors.goal = "Select a fitness goal.";
  if (!profile.preference) errors.preference = "Select a nutrition preference.";

  return errors;
}
