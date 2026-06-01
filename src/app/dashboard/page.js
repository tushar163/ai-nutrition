"use client";

import ExportPdfButton from "@/components/ExportPdfButton";
import FitnessMetrics from "@/components/FitnessMetrics";
import GoalSelector from "@/components/GoalSelector";
import Loader from "@/components/Loader";
import MealPlan from "@/components/MealPlan";
import Navbar from "@/components/Navbar";
import NutritionPreference from "@/components/NutritionPreference";
import NutritionSummary from "@/components/NutritionSummary";
import ProfileForm from "@/components/ProfileForm";
import { useNutrition } from "@/hooks/useNutrition";

export default function DashboardPage() {
  const nutrition = useNutrition();
  const {
    profile,
    setProfile,
    metrics,
    plan,
    savedPlanId,
    loading,
    error,
    notice,
    generatePlan,
    calculateMetrics,
    savePlan,
  } = nutrition;

  return (
    <main className="min-h-screen ">
      <Navbar />
      <div className="mx-auto grid max-w-7xl gap-6 px-4 py-6 sm:px-6 xl:grid-cols-[360px_minmax(0,1fr)]">
        <aside className="grid content-start gap-4">
          <ProfileForm
            profile={profile}
            setProfile={setProfile}
            onCalculate={calculateMetrics}
            loading={loading === "metrics"}
          />
          <GoalSelector
            value={profile.goal}
            onChange={(goal) => setProfile((current) => ({ ...current, goal }))}
          />
          <NutritionPreference
            value={profile.preference}
            onChange={(preference) => setProfile((current) => ({ ...current, preference }))}
          />
        </aside>

        <section className="grid content-start gap-5">
          <div className="premium-panel rounded-2xl p-5 sm:p-6">
            <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-center">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-emerald-700">
                  Dashboard
                </p>
                <h1 className="mt-1 text-3xl font-bold tracking-normal text-stone-950 sm:text-4xl">
                  Nutrition plan workspace
                </h1>
                <p className="mt-2 max-w-2xl text-sm leading-6 text-stone-600">
                  Generate an AI plan, edit portions, save the result, and export a PDF from one responsive workspace.
                </p>
              </div>
              <div className="grid gap-2 sm:flex sm:flex-wrap lg:justify-end">
                <button
                  type="button"
                  disabled={loading === "plan"}
                  onClick={generatePlan}
                  className="rounded-lg bg-emerald-700 px-4 py-3 text-sm font-semibold text-white shadow-sm hover:bg-emerald-800 disabled:opacity-60"
                >
                  {loading === "plan" ? <Loader label="Generating" /> : "Generate AI plan"}
                </button>
                <button
                  type="button"
                  disabled={!plan || loading === "save"}
                  onClick={savePlan}
                  className="rounded-lg bg-stone-950 px-4 py-3 text-sm font-semibold text-white shadow-sm hover:bg-stone-800 disabled:opacity-60"
                >
                  {loading === "save" ? <Loader label="Saving" /> : "Save plan"}
                </button>
                <ExportPdfButton disabled={!plan} savedPlanId={savedPlanId} />
              </div>
            </div>
            {error ? <p className="mt-4 rounded-lg bg-red-50 p-3 text-sm font-medium text-red-700">{error}</p> : null}
            {notice ? <p className="mt-4 rounded-lg bg-emerald-50 p-3 text-sm font-medium text-emerald-800">{notice}</p> : null}
          </div>

          <FitnessMetrics metrics={metrics} />

          <div id="nutrition-print" className="print-surface grid gap-5 rounded-lg">

            <div className="grid gap-5 ">
             
              <NutritionSummary plan={plan} />
            </div>
            <MealPlan
                plan={plan}
                actions={{
                  updateFood: nutrition.updateFood,
                  replaceFood: nutrition.replaceFood,
                  addFood: nutrition.addFood,
                  deleteFood: nutrition.deleteFood,
                }}
              />
            {plan ? (
              <section className="quiet-panel rounded-xl p-5">
                <h2 className="text-lg font-semibold text-stone-950">Recommendations</h2>
                <div className="mt-3 grid gap-2 text-sm leading-6 text-stone-700 sm:grid-cols-3">
                  <p>Distribute protein across meals for better satiety and recovery.</p>
                  <p>Adjust food quantities weekly based on weight trend and energy levels.</p>
                  <p>Keep water intake consistent and pair meals with fiber-rich vegetables.</p>
                </div>
              </section>
            ) : null}
          </div>
        </section>
       
      </div>
    </main>
  );
}
