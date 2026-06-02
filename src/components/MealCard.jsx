"use client";

import { FOOD_OPTIONS } from "@/lib/nutritionDatabase";
import { Button, Input, Label, ListBox, Select, TextField } from "@heroui/react";

export default function MealCard({
  mealKey,
  meal,
  onUpdateFood,
  onReplaceFood,
  onAddFood,
  onDeleteFood,
}) {
  const totals = meal?.totals || {};

  return (
    <article className="overflow-hidden rounded-xl border border-stone-200 bg-white shadow-sm">
      <div className="border-b border-stone-100 bg-gradient-to-r from-white to-emerald-50/70 p-4">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="text-base font-semibold capitalize text-stone-950">{mealKey}</h3>
            <p className="text-sm text-stone-500">{meal?.time || "--"}</p>
          </div>
          <div className="rounded-lg bg-white px-3 py-2 text-right shadow-sm ring-1 ring-stone-200">
            <p className="text-xs font-medium text-stone-500">Meal total</p>
            <p className="text-sm font-bold text-emerald-800">{totals.calories || 0} kcal</p>
          </div>
        </div>
      </div>

      <div className="p-4">
        <div className="mb-4 flex items-center justify-between gap-3">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-stone-400">
            Foods
          </p>
          <Button onClick={() => onAddFood(mealKey)}>
            Add food
          </Button>
        </div>

        <div className="grid gap-3">
          {(meal?.foods || []).map((food, index) => (
            <div key={`${food.name}-${index}`} className="rounded-xl border border-stone-200 bg-stone-50/60 p-3">
              <div className="grid gap-2 md:grid-cols-[minmax(0,1fr)_120px]">
                <TextField
                  className="w-full"
                  name={`${mealKey}-food-name-${index}`}
                  value={food.name || ""}
                  onChange={(val) => onUpdateFood(mealKey, index, { name: val })}
                >
                  <Label>Food</Label>
                  <Input disabled={true} placeholder="Enter food name" />
                </TextField>

                <TextField
                  className="w-full"
                  name={`${mealKey}-food-quantity-${index}`}
                  value={String(food.quantity || 0)}
                  onChange={(val) => onUpdateFood(mealKey, index, { quantity: Number(val) })}
                >
                  <Label>Grams</Label>
                  <Input type="number" min="1" placeholder="0" />
                </TextField>
              </div>

              <div className="mt-3 grid gap-2 sm:grid-cols-[1fr_auto]">
                <Select
                  className="w-full"
                  placeholder="Replace with local food"
                  onSelectionChange={(key) => {
                    if (key) {
                      onReplaceFood(mealKey, index, String(key));
                    }
                  }}
                >
                  <Label>Replace food</Label>
                  <Select.Trigger>
                    <Select.Value />
                    <Select.Indicator />
                  </Select.Trigger>
                  <Select.Popover>
                    <ListBox>
                      {FOOD_OPTIONS.map((option) => (
                        <ListBox.Item
                          key={option.name.toLowerCase()}
                          id={option.name.toLowerCase()}
                          textValue={option.name}
                        >
                          {option.name}
                          <ListBox.ItemIndicator />
                        </ListBox.Item>
                      ))}
                    </ListBox>
                  </Select.Popover>
                </Select>

                <Button
                  variant="danger-soft"
                  onClick={() => onDeleteFood(mealKey, index)}
                >
                  Delete
                </Button>
              </div>

              <div className="mt-3 grid grid-cols-2 gap-2 text-xs text-stone-600 sm:grid-cols-4">
                <Pill label="Calories" value={food.calories} />
                <Pill label="Protein" value={`${food.protein}g`} />
                <Pill label="Carbs" value={`${food.carbs}g`} />
                <Pill label="Fat" value={`${food.fat}g`} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </article>
  );
}

function Pill({ label, value }) {
  return (
    <div className="rounded-md bg-stone-100 px-2 py-2 text-center">
      <span className="block text-[10px] font-semibold uppercase tracking-[0.12em] text-stone-500">{label}</span>
      <span className="mt-1 block font-semibold text-stone-950">{value}</span>
    </div>
  );
}