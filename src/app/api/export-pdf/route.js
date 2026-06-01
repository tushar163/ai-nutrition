import { connectMongoDB } from "@/lib/mongodb";
import { buildServerPdf } from "@/lib/pdfGenerator";
import NutritionPlan from "@/models/NutritionPlan";
import User from "@/models/User";

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const planId = searchParams.get("planId");

    if (!planId) {
      return Response.json({ message: "planId query parameter is required." }, { status: 400 });
    }

    await connectMongoDB();

    const savedPlan = await NutritionPlan.findById(planId).lean();
    if (!savedPlan) {
      return Response.json({ message: "Plan not found." }, { status: 404 });
    }

    const user = await User.findById(savedPlan.userId).lean();
    const meals = savedPlan.meals || {};
    const pdf = buildServerPdf({
      user,
      metrics: savedPlan,
      plan: { ...meals, dailySummary: savedPlan.dailySummary },
    });

    return new Response(pdf, {
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": `attachment; filename="nutrition-plan-${planId}.pdf"`,
      },
    });
  } catch (error) {
    return Response.json(
      { message: "Unable to export PDF.", detail: error.message },
      { status: 500 },
    );
  }
}
