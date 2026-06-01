import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#f7f7f2] text-stone-950">
      <section className="mx-auto flex min-h-screen w-full max-w-6xl flex-col justify-center px-6 py-10 sm:px-8">
        <div className="max-w-3xl">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.28em] text-emerald-700">
            AI Nutrition Dashboard
          </p>
          <h1 className="text-5xl font-semibold leading-tight tracking-normal text-stone-950 sm:text-7xl">
            Build a smarter meal plan from real fitness metrics.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-stone-600">
            Calculate BMI, BMR, TDEE, ideal weight, generate Gemini-powered
            nutrition plans, edit meals, track macros, save to MongoDB, and
            export a polished PDF.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/dashboard"
              className="rounded-lg bg-emerald-700 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-800"
            >
              Open dashboard
            </Link>
            <a
              href="#features"
              className="rounded-lg border border-stone-300 bg-white px-5 py-3 text-sm font-semibold text-stone-900 transition hover:border-stone-500"
            >
              View features
            </a>
          </div>
        </div>

        <div
          id="features"
          className="mt-14 grid gap-3 sm:grid-cols-2 lg:grid-cols-4"
        >
          {[
            "Fitness profile validation",
            "Gemini 2.5 Flash JSON plans",
            "Editable meals and macros",
            "PDF export and MongoDB save",
          ].map((feature) => (
            <div
              key={feature}
              className="rounded-lg border border-stone-200 bg-white p-4 text-sm font-medium text-stone-800 shadow-sm"
            >
              {feature}
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
