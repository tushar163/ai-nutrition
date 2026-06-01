const metricLabels = [
  ["bmi", "BMI", ""],
  ["ibw", "IBW", "kg"],
  ["bmr", "BMR", "kcal"],
  ["tdee", "TDEE", "kcal"],
  ["targetCalories", "Target Calories", "kcal"],
];

export default function FitnessMetrics({ metrics }) {
  return (
    <section className="grid gap-3 sm:grid-cols-2 xl:grid-cols-5">
      {metricLabels.map(([key, label, unit]) => (
        <div key={key} className="quiet-panel rounded-xl p-4">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-stone-500">{label}</p>
          <p className="mt-3 text-3xl font-bold tracking-normal text-stone-950">
            {metrics?.[key] ?? "--"}
            {unit ? <span className="ml-1 text-sm font-medium text-stone-500">{unit}</span> : null}
          </p>
          {key === "bmi" && metrics?.bmiCategory ? (
            <p className="mt-2 text-sm font-medium text-emerald-700">{metrics.bmiCategory}</p>
          ) : null}
        </div>
      ))}
    </section>
  );
}
