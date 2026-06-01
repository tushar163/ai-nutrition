"use client";

import MealCard from "@/components/MealCard";

const mealKeys = ["breakfast", "lunch", "snack", "dinner"];

export default function MealPlan({ plan, actions }) {
  if (!plan) {
    return (
      <section className="quiet-panel rounded-xl border-dashed p-8 text-center text-sm text-stone-600">
        Generate a nutrition plan to edit meals and recalculate macros.
      </section>
    );
  }

  return (
    <section className="grid gap-4 2xl:grid-cols-2">
      {mealKeys.map((mealKey) => (
        <MealCard
          key={mealKey}
          mealKey={mealKey}
          meal={plan[mealKey]}
          onUpdateFood={actions.updateFood}
          onReplaceFood={actions.replaceFood}
          onAddFood={actions.addFood}
          onDeleteFood={actions.deleteFood}
        />
      ))}
    </section>
  );
}
