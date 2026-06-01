"use client";

const preferences = ["vegetarian", "vegan", "eggetarian", "non-vegetarian"];

export default function NutritionPreference({ value, onChange }) {
  return (
    <section className="premium-panel rounded-xl p-5">
      <h2 className="text-lg font-semibold text-stone-950">Nutrition preference</h2>
      <div className="mt-4 grid grid-cols-2 gap-2">
        {preferences.map((preference) => (
          <button
            key={preference}
            type="button"
            onClick={() => onChange(preference)}
            className={`rounded-xl border px-3 py-3 text-sm font-semibold capitalize transition ${
              value === preference
                ? "border-emerald-700 bg-emerald-700 text-white"
                : "border-stone-200 bg-white text-stone-800 hover:border-stone-400"
            }`}
          >
            {preference.replace("-", " ")}
          </button>
        ))}
      </div>
    </section>
  );
}
