import { GoogleGenAI } from "@google/genai";
import { recalculateMealPlan } from "@/utils/calculateMacros";

const mealKeys = ["breakfast", "lunch", "snack", "dinner"];

export async function generateNutritionPlan({ profile, metrics }) {
  if (!process.env.GEMINI_API_KEY || process.env.GEMINI_API_KEY === "your_key") {
    return buildFallbackPlan(profile, metrics);
  }

  const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
  const prompt = buildNutritionPrompt(profile, metrics);
  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      temperature: 0.35,
    },
  });

  const text = response.text || response.candidates?.[0]?.content?.parts?.[0]?.text;
  const parsed = JSON.parse(cleanJson(text));
  return normalizePlan(parsed.plan || parsed);
}

export function buildNutritionPrompt(profile, metrics) {
  return `
Return JSON only. Create a one-day ${profile.preference} nutrition plan for:
Name: ${profile.name}
Age: ${profile.age}
Gender: ${profile.gender}
Height: ${profile.height} cm
Weight: ${profile.weight} kg
Activity level: ${profile.activityLevel}
Goal: ${profile.goal}
BMI: ${metrics.bmi}
BMR: ${metrics.bmr}
TDEE: ${metrics.tdee}
Target calories: ${metrics.targetCalories}

Use common Indian-friendly foods where practical. Each food must include:
name, quantity in grams, calories, protein, carbs, fat.

Required JSON shape:
{
  "breakfast": { "time": "", "foods": [] },
  "lunch": { "time": "", "foods": [] },
  "snack": { "time": "", "foods": [] },
  "dinner": { "time": "", "foods": [] },
  "dailySummary": { "totalCalories": 0, "protein": 0, "carbs": 0, "fat": 0 }
}`;
}

export function normalizePlan(plan) {
  const normalized = {};
  mealKeys.forEach((key) => {
    normalized[key] = {
      time: plan?.[key]?.time || defaultTime(key),
      foods: (plan?.[key]?.foods || []).map((food) => ({
        name: food.name || food.food || "Custom food",
        quantity: Number(food.quantity || food.grams || 100),
        calories: Math.round(Number(food.calories || 0)),
        protein: Number(Number(food.protein || 0).toFixed(1)),
        carbs: Number(Number(food.carbs || 0).toFixed(1)),
        fat: Number(Number(food.fat || 0).toFixed(1)),
      })),
    };
  });

  return recalculateMealPlan(normalized);
}

function buildFallbackPlan(profile, metrics) {
  const vegetarianProtein = profile.preference === "vegan" ? "Tofu" : "Paneer";
  const dinnerProtein =
    profile.preference === "non-vegetarian" ? "Chicken" : vegetarianProtein;

  return recalculateMealPlan({
    breakfast: {
      time: "08:00",
      foods: [
        { name: "Oats", quantity: 70 },
        { name: "Milk", quantity: profile.preference === "vegan" ? 0 : 200 },
        { name: "Banana", quantity: 100 },
      ].filter((food) => food.quantity > 0),
    },
    lunch: {
      time: "13:00",
      foods: [
        { name: "Rice", quantity: 180 },
        { name: "Dal", quantity: 160 },
        { name: "Vegetables", quantity: 150 },
      ],
    },
    snack: {
      time: "17:00",
      foods: [
        { name: "Apple", quantity: 150 },
        { name: "Almonds", quantity: metrics.targetCalories > 2200 ? 30 : 18 },
      ],
    },
    dinner: {
      time: "20:30",
      foods: [
        { name: dinnerProtein, quantity: 160 },
        { name: "Roti", quantity: 90 },
        { name: "Vegetables", quantity: 150 },
      ],
    },
  });
}

function cleanJson(text = "{}") {
  return text.replace(/```json|```/g, "").trim();
}

function defaultTime(meal) {
  return {
    breakfast: "08:00",
    lunch: "13:00",
    snack: "17:00",
    dinner: "20:30",
  }[meal];
}
