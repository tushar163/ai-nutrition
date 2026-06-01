import MacroChart from "@/components/MacroChart";

export default function NutritionSummary({ plan }) {
  const summary = plan?.dailySummary;

  return (
    <section className="quiet-panel rounded-xl p-5">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 className="text-lg font-semibold text-stone-950">Macro breakdown</h2>
          <p className="text-sm text-stone-600">Calories update instantly as meals change.</p>
        </div>
        <div className="rounded-xl bg-stone-950 px-3 py-2 text-right text-white shadow-sm">
          <p className="text-xs text-stone-300">Total</p>
          <p className="text-lg font-semibold">{summary?.totalCalories || 0} kcal</p>
        </div>
      </div>

      <MacroChart summary={summary} />

      <div className="grid grid-cols-3 gap-2 text-center">
        <Macro label="Protein" value={summary?.protein || 0} />
        <Macro label="Carbs" value={summary?.carbs || 0} />
        <Macro label="Fat" value={summary?.fat || 0} />
      </div>
    </section>
  );
}

function Macro({ label, value }) {
  return (
    <div className="rounded-xl bg-stone-100 px-2 py-3">
      <p className="text-xs font-medium text-stone-500">{label}</p>
      <p className="text-lg font-semibold text-stone-950">{value}g</p>
    </div>
  );
}
