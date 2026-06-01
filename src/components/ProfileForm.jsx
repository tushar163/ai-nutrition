"use client";

import { useForm } from "react-hook-form";

const activityOptions = [
  ["sedentary", "Sedentary"],
  ["light", "Light"],
  ["moderate", "Moderate"],
  ["active", "Active"],
];

export default function ProfileForm({ profile, setProfile, onCalculate, loading }) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: {
      name: profile.name,
      age: profile.age,
      gender: profile.gender,
      height: profile.height,
      weight: profile.weight,
      activityLevel: profile.activityLevel,
    },
    mode: "onBlur",
  });

  function submit(values) {
    const latestProfile = {
      name: values.name,
      age: values.age,
      gender: values.gender,
      height: values.height,
      weight: values.weight,
      activityLevel: values.activityLevel,
      preference: profile.preference,
      goal: profile.goal,
    };
    setProfile(latestProfile);
    onCalculate(latestProfile);
  }

  return (
    <form onSubmit={handleSubmit(submit)} className="premium-panel rounded-xl p-5">
      <div className="mb-4">
        <h2 className="text-lg font-semibold text-stone-950">Fitness profile</h2>
        <p className="text-sm text-stone-600">Enter the baseline data used for nutrition calculations.</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Name" error={errors.name?.message}>
          <input className="input" {...register("name", { required: "Name is required", minLength: 2 })} onChange={(e) => setProfile((p) => ({ ...p, name: e.target.value }))} />
        </Field>
        <Field label="Age" error={errors.age?.message}>
          <input type="number" className="input" {...register("age", { required: "Age is required", min: 13, max: 100 })} onChange={(e) => setProfile((p) => ({ ...p, age: e.target.value }))} />
        </Field>
        <Field label="Gender">
          <select className="input" {...register("gender")} onChange={(e) => setProfile((p) => ({ ...p, gender: e.target.value }))}>
            <option value="male">Male</option>
            <option value="female">Female</option>
          </select>
        </Field>
        <Field label="Activity">
          <select className="input" {...register("activityLevel")} onChange={(e) => setProfile((p) => ({ ...p, activityLevel: e.target.value }))}>
            {activityOptions.map(([value, label]) => (
              <option key={value} value={value}>{label}</option>
            ))}
          </select>
        </Field>
        <Field label="Height (cm)" error={errors.height?.message}>
          <input type="number" className="input" {...register("height", { required: "Height is required", min: 100, max: 250 })} onChange={(e) => setProfile((p) => ({ ...p, height: e.target.value }))} />
        </Field>
        <Field label="Weight (kg)" error={errors.weight?.message}>
          <input type="number" className="input" {...register("weight", { required: "Weight is required", min: 30, max: 250 })} onChange={(e) => setProfile((p) => ({ ...p, weight: e.target.value }))} />
        </Field>
      </div>

      <button disabled={loading} className="mt-5 w-full rounded-lg bg-stone-950 px-4 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-stone-800 disabled:opacity-60">
        {loading ? "Calculating..." : "Calculate metrics"}
      </button>
    </form>
  );
}

function Field({ label, error, children }) {
  return (
    <label className="grid gap-1 text-sm font-medium text-stone-700">
      {label}
      {children}
      {error ? <span className="text-xs text-red-600">{error}</span> : null}
    </label>
  );
}
