"use client";

import { toast } from "@heroui/react";
import { useMemo, useState } from "react";
import { recalculateMealPlan, calculateFoodMacros } from "@/utils/calculateMacros";

const initialProfile = {
  name: "",
  age: "",
  gender: "male",
  height: "",
  weight: "",
  activityLevel: "moderate",
  preference: "vegetarian",
  goal: "maintain",
};

export function useNutrition() {
  const [profile, setProfile] = useState(initialProfile);
  const [metrics, setMetrics] = useState(null);
  const [plan, setPlan] = useState(null);
  const [savedPlanId, setSavedPlanId] = useState(null);
  const [loading, setLoading] = useState("");
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  const hasPlan = useMemo(() => Boolean(plan?.dailySummary), [plan]);

  async function calculateMetrics(profileOverride) {
    setLoading("metrics");
    setError("");
    setNotice("");
    try {
      const activeProfile = profileOverride || profile;
      if (profileOverride) setProfile(profileOverride);
      const response = await fetch("/api/calculate-metrics", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(activeProfile),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(formatApiError(data));
      setMetrics(data.metrics);
      toast.success("Metrics calculated", {
        description: `Target calories: ${data.metrics.targetCalories} kcal`,
        
      });
      return data.metrics;
    } catch (err) {
      setError(err.message);
      toast.danger("Unable to calculate metrics", {
        description: err.message,
      });
      return null;
    } finally {
      setLoading("");
    }
  }

  async function generatePlan() {
    setLoading("plan");
    setError("");
    setNotice("");
    try {
      const readyMetrics = metrics || (await calculateMetrics(profile));
      if (!readyMetrics) return;

      const response = await fetch("/api/generate-plan", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ profile, metrics: readyMetrics }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(formatApiError(data));
      setMetrics(data.metrics);
      setPlan(data.plan);
      setSavedPlanId(null);
      setNotice("Nutrition plan generated.");
      toast.success("Nutrition plan generated", {
        description: "Your editable meal plan is ready.",
      });
    } catch (err) {
      setError(err.message);
      toast.danger("Unable to generate plan", {
        description: err.message,
      });
    } finally {
      setLoading("");
    }
  }

  async function savePlan() {
    if (!plan || !metrics) {
      toast.warning("Generate a plan first", {
        description: "A nutrition plan is required before saving.",
      });
      return;
    }
    setLoading("save");
    setError("");
    setNotice("");
    try {
      const response = await fetch("/api/save-plan", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ profile, metrics, plan }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(formatApiError(data));
      setSavedPlanId(data.planId);
      setNotice("Plan saved to MongoDB.");
      toast.success("Plan saved", {
        description: "Your nutrition plan was saved to MongoDB.",
      });
    } catch (err) {
      setError(err.message);
      toast.danger("Unable to save plan", {
        description: err.message,
      });
    } finally {
      setLoading("");
    }
  }

  function updateFood(mealKey, index, updates) {
    setPlan((current) => {
      const next = structuredClone(current);
      const currentFood = next[mealKey].foods[index];
      const food = scaleFoodForQuantity(currentFood, updates);
      next[mealKey].foods[index] = food;
      return recalculateMealPlan(next);
    });
  }

  function replaceFood(mealKey, index, foodName) {
    setPlan((current) => {
      const next = structuredClone(current);
      const quantity = next[mealKey].foods[index]?.quantity || 100;
      next[mealKey].foods[index] = calculateFoodMacros(foodName, quantity);
      return recalculateMealPlan(next);
    });
  }

  function addFood(mealKey, foodName = "Oats") {
    setPlan((current) => {
      const next = structuredClone(current);
      next[mealKey].foods.push(calculateFoodMacros(foodName, 100));
      return recalculateMealPlan(next);
    });
  }

  function deleteFood(mealKey, index) {
    setPlan((current) => {
      const next = structuredClone(current);
      next[mealKey].foods.splice(index, 1);
      return recalculateMealPlan(next);
    });
  }

  return {
    profile,
    setProfile,
    metrics,
    plan,
    setPlan,
    savedPlanId,
    loading,
    error,
    notice,
    hasPlan,
    calculateMetrics,
    generatePlan,
    savePlan,
    updateFood,
    replaceFood,
    addFood,
    deleteFood,
  };
}

function formatApiError(data) {
  if (data?.errors) return Object.values(data.errors).join(" ");
  return data?.detail || data?.message || "Something went wrong.";
}

function scaleFoodForQuantity(food, updates) {
  const nextFood = { ...food, ...updates };
  if (!Object.prototype.hasOwnProperty.call(updates, "quantity")) return nextFood;

  const previousQuantity = Number(food.quantity || 100);
  const nextQuantity = Math.max(0, Number(updates.quantity || 0));
  if (!previousQuantity || previousQuantity === nextQuantity) {
    return { ...nextFood, quantity: nextQuantity };
  }

  const ratio = nextQuantity / previousQuantity;
  return {
    ...nextFood,
    quantity: nextQuantity,
    calories: Math.round(Number(food.calories || 0) * ratio),
    protein: Number((Number(food.protein || 0) * ratio).toFixed(1)),
    carbs: Number((Number(food.carbs || 0) * ratio).toFixed(1)),
    fat: Number((Number(food.fat || 0) * ratio).toFixed(1)),
  };
}
