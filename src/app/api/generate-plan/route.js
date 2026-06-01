import { calculateFitnessMetrics, validateProfile } from "@/lib/calculations";
import { generateNutritionPlan } from "@/lib/gemini";

export async function POST(request) {
  try {
    const { profile, metrics: suppliedMetrics } = await request.json();
    const errors = validateProfile(profile);

    if (Object.keys(errors).length) {
      return Response.json({ errors }, { status: 400 });
    }

    const metrics = suppliedMetrics || calculateFitnessMetrics(profile);
    const plan = await generateNutritionPlan({ profile, metrics });

    return Response.json({ plan, metrics });
  } catch (error) {
    return Response.json(
      { message: "Unable to generate nutrition plan.", detail: error.message },
      { status: 500 },
    );
  }
}
