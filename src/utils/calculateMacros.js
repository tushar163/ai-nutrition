import { FOOD_DATABASE } from "@/lib/nutritionDatabase";

export function getTargetCalories(tdee, goal) {
  if (goal === "weight-loss") return Math.max(1200, Math.round(tdee - 500));
  if (goal === "weight-gain") return Math.round(tdee + 500);
  return Math.round(tdee);
}

export function calculateFoodMacros(foodName, grams = 100) {
  const key = String(foodName || "").toLowerCase().trim();
  const food = FOOD_DATABASE[key];
  if (!food) {
    return {
      name: foodName || "Custom food",
      quantity: Number(grams) || 0,
      calories: 0,
      protein: 0,
      carbs: 0,
      fat: 0,
    };
  }

  const multiplier = (Number(grams) || 0) / 100;
  return {
    name: food.name,
    quantity: Number(grams) || 0,
    calories: Math.round(food.calories * multiplier),
    protein: Number((food.protein * multiplier).toFixed(1)),
    carbs: Number((food.carbs * multiplier).toFixed(1)),
    fat: Number((food.fat * multiplier).toFixed(1)),
  };
}

export function recalculateMealPlan(plan) {
  const mealKeys = ["breakfast", "lunch", "snack", "dinner"];
  const nextPlan = { ...plan };
  const dailySummary = { totalCalories: 0, protein: 0, carbs: 0, fat: 0 };

  mealKeys.forEach((mealKey) => {
    const meal = nextPlan[mealKey] || { time: "", foods: [] };
    const foods = (meal.foods || []).map((food) => {
      const grams = food.quantity || food.grams || 100;
      const name = food.name || food.food || foodNameFrom(food);
      if (FOOD_DATABASE[String(name).toLowerCase().trim()]) {
        return calculateFoodMacros(name, grams);
      }
      if (food.calories || food.protein || food.carbs || food.fat) {
        return {
          ...food,
          name,
          quantity: Number(grams),
          calories: Math.round(Number(food.calories) || 0),
          protein: Number(Number(food.protein || 0).toFixed(1)),
          carbs: Number(Number(food.carbs || 0).toFixed(1)),
          fat: Number(Number(food.fat || 0).toFixed(1)),
        };
      }
      return calculateFoodMacros(name, grams);
    });

    const totals = foods.reduce(
      (sum, food) => ({
        calories: sum.calories + Number(food.calories || 0),
        protein: sum.protein + Number(food.protein || 0),
        carbs: sum.carbs + Number(food.carbs || 0),
        fat: sum.fat + Number(food.fat || 0),
      }),
      { calories: 0, protein: 0, carbs: 0, fat: 0 },
    );

    dailySummary.totalCalories += totals.calories;
    dailySummary.protein += totals.protein;
    dailySummary.carbs += totals.carbs;
    dailySummary.fat += totals.fat;

    nextPlan[mealKey] = {
      ...meal,
      foods,
      totals: {
        calories: Math.round(totals.calories),
        protein: Number(totals.protein.toFixed(1)),
        carbs: Number(totals.carbs.toFixed(1)),
        fat: Number(totals.fat.toFixed(1)),
      },
    };
  });

  nextPlan.dailySummary = {
    totalCalories: Math.round(dailySummary.totalCalories),
    protein: Number(dailySummary.protein.toFixed(1)),
    carbs: Number(dailySummary.carbs.toFixed(1)),
    fat: Number(dailySummary.fat.toFixed(1)),
  };

  return nextPlan;
}

function foodNameFrom(food) {
  return typeof food === "string" ? food : "Custom food";
}
