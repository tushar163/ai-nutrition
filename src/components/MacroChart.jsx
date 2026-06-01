"use client";

import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";

const COLORS = ["#047857", "#d97706", "#7c3aed"];

export default function MacroChart({ summary }) {
  const proteinCalories = (summary?.protein || 0) * 4;
  const carbCalories = (summary?.carbs || 0) * 4;
  const fatCalories = (summary?.fat || 0) * 9;
  const data = [
    { name: "Protein", value: proteinCalories },
    { name: "Carbs", value: carbCalories },
    { name: "Fat", value: fatCalories },
  ].filter((item) => item.value > 0);
  const total = data.reduce((sum, item) => sum + item.value, 0);

  return (
    <div className="h-64 w-full">
      {data.length ? (
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              dataKey="value"
              nameKey="name"
              innerRadius={58}
              outerRadius={86}
              paddingAngle={3}
              label={({ name, value }) => `${name} ${Math.round((value / total) * 100)}%`}
            >
              {data.map((entry, index) => (
                <Cell key={entry.name} fill={COLORS[index]} />
              ))}
            </Pie>
            <Tooltip formatter={(value) => `${Math.round(value)} kcal`} />
          </PieChart>
        </ResponsiveContainer>
      ) : (
        <div className="flex h-full items-center justify-center rounded-lg border border-dashed border-stone-300 text-sm text-stone-500">
          Generate a plan to see macro percentages.
        </div>
      )}
    </div>
  );
}
