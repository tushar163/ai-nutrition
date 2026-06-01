import { calculateFitnessMetrics, validateProfile } from "@/lib/calculations";

export async function POST(request) {
  try {
    const profile = await request.json();
    const errors = validateProfile(profile);

    if (Object.keys(errors).length) {
      return Response.json({ errors }, { status: 400 });
    }

    return Response.json({ metrics: calculateFitnessMetrics(profile) });
  } catch (error) {
    return Response.json(
      { message: "Unable to calculate metrics.", detail: error.message },
      { status: 500 },
    );
  }
}
