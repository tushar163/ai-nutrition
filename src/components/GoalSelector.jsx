"use client";

const goals = [
  ["weight-loss", "Weight Loss", "Target a measured calorie deficit."],
  ["maintain", "Maintain Weight", "Match calories to daily burn."],
  ["weight-gain", "Weight Gain", "Add calories for lean mass gain."],
];

export default function GoalSelector({ value, onChange }) {
  return (
    <section className="premium-panel rounded-xl p-5">
      <h2 className="text-lg font-semibold text-stone-950">Fitness goal</h2>
      <div className="mt-4 grid gap-3">
        {goals.map(([goal, title, description]) => (
          <button
            key={goal}
            type="button"
            onClick={() => onChange(goal)}
            className={`rounded-xl border p-4 text-left transition ${
              value === goal
                ? "border-emerald-700 bg-emerald-50 text-emerald-950"
                : "border-stone-200 bg-white text-stone-800 hover:border-stone-400"
            }`}
          >
            <span className="block text-sm font-semibold">{title}</span>
            <span className="mt-1 block text-xs text-stone-600">{description}</span>
          </button>
        ))}
      </div>
    </section>
  );
}
