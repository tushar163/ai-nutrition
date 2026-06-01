import mongoose from "mongoose";

const FoodSchema = new mongoose.Schema(
  {
    name: String,
    quantity: Number,
    calories: Number,
    protein: Number,
    carbs: Number,
    fat: Number,
  },
  { _id: false },
);

const MealSchema = new mongoose.Schema(
  {
    time: String,
    foods: [FoodSchema],
    totals: {
      calories: Number,
      protein: Number,
      carbs: Number,
      fat: Number,
    },
  },
  { _id: false },
);

const NutritionPlanSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    bmi: Number,
    ibw: Number,
    bmr: Number,
    tdee: Number,
    targetCalories: Number,
    meals: {
      breakfast: MealSchema,
      lunch: MealSchema,
      snack: MealSchema,
      dinner: MealSchema,
    },
    dailySummary: {
      totalCalories: Number,
      protein: Number,
      carbs: Number,
      fat: Number,
    },
  },
  { timestamps: { createdAt: true, updatedAt: false } },
);

export default mongoose.models.NutritionPlan ||
  mongoose.model("NutritionPlan", NutritionPlanSchema);
