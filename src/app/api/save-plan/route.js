import { connectMongoDB } from "@/lib/mongodb";
import User from "@/models/User";
import NutritionPlan from "@/models/NutritionPlan";

export async function POST(request) {
  try {
    const { profile, metrics, plan } = await request.json();

    if (!profile || !metrics || !plan) {
      return Response.json({ message: "Profile, metrics, and plan are required." }, { status: 400 });
    }

    await connectMongoDB();

    const user = await User.create({
      name: profile.name,
      age: Number(profile.age),
      gender: profile.gender,
      height: Number(profile.height),
      weight: Number(profile.weight),
      preference: profile.preference,
      goal: profile.goal,
    });

    const savedPlan = await NutritionPlan.create({
      userId: user._id,
      bmi: metrics.bmi,
      ibw: metrics.ibw,
      bmr: metrics.bmr,
      tdee: metrics.tdee,
      targetCalories: metrics.targetCalories,
      meals: {
        breakfast: plan.breakfast,
        lunch: plan.lunch,
        snack: plan.snack,
        dinner: plan.dinner,
      },
      dailySummary: plan.dailySummary,
    });

    return Response.json({
      message: "Nutrition plan saved.",
      userId: user._id,
      planId: savedPlan._id,
    });
  } catch (error) {
    return Response.json(
      { message: "Unable to save plan.", detail: error.message },
      { status: 500 },
    );
  }
}
