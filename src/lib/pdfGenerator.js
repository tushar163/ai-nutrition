import jsPDF from "jspdf";

export async function exportElementToPdf(elementId, fileName = "nutrition-plan.pdf") {
  const html2canvas = (await import("html2canvas")).default;
  const element = document.getElementById(elementId);
  if (!element) throw new Error("Printable nutrition plan was not found.");

  const canvas = await html2canvas(element, {
    scale: 2,
    backgroundColor: "#ffffff",
    useCORS: true,
  });
  const image = canvas.toDataURL("image/png");
  const pdf = new jsPDF("p", "mm", "a4");
  const pageWidth = pdf.internal.pageSize.getWidth();
  const pageHeight = pdf.internal.pageSize.getHeight();
  const imageHeight = (canvas.height * pageWidth) / canvas.width;
  let heightLeft = imageHeight;
  let position = 0;

  pdf.addImage(image, "PNG", 0, position, pageWidth, imageHeight);
  heightLeft -= pageHeight;

  while (heightLeft > 0) {
    position = heightLeft - imageHeight;
    pdf.addPage();
    pdf.addImage(image, "PNG", 0, position, pageWidth, imageHeight);
    heightLeft -= pageHeight;
  }

  pdf.save(fileName);
}

export function buildServerPdf({ user, metrics, plan }) {
  const pdf = new jsPDF();
  let y = 18;

  pdf.setFont("helvetica", "bold");
  pdf.setFontSize(18);
  pdf.text("AI Nutrition Plan", 14, y);
  y += 10;

  pdf.setFont("helvetica", "normal");
  pdf.setFontSize(10);
  pdf.text(`User: ${user?.name || "User"} | Goal: ${user?.goal || "Nutrition goal"}`, 14, y);
  y += 7;
  pdf.text(
    `BMI: ${metrics?.bmi || "-"} | IBW: ${metrics?.ibw || "-"} kg | BMR: ${
      metrics?.bmr || "-"
    } | TDEE: ${metrics?.tdee || "-"} | Target: ${metrics?.targetCalories || "-"} kcal`,
    14,
    y,
  );
  y += 10;

  ["breakfast", "lunch", "snack", "dinner"].forEach((mealKey) => {
    const meal = plan?.[mealKey] || {};
    pdf.setFont("helvetica", "bold");
    pdf.text(`${mealKey.toUpperCase()} (${meal.time || "-"})`, 14, y);
    y += 6;
    pdf.setFont("helvetica", "normal");
    (meal.foods || []).forEach((food) => {
      const line = `${food.name} - ${food.quantity}g, ${food.calories} kcal, P ${food.protein}g, C ${food.carbs}g, F ${food.fat}g`;
      pdf.text(line.slice(0, 105), 18, y);
      y += 5;
      if (y > 280) {
        pdf.addPage();
        y = 18;
      }
    });
    y += 4;
  });

  const summary = plan?.dailySummary || {};
  pdf.setFont("helvetica", "bold");
  pdf.text("Daily Summary", 14, y);
  y += 6;
  pdf.setFont("helvetica", "normal");
  pdf.text(
    `${summary.totalCalories || 0} kcal | Protein ${summary.protein || 0}g | Carbs ${
      summary.carbs || 0
    }g | Fat ${summary.fat || 0}g`,
    14,
    y,
  );
  y += 10;
  pdf.text("Recommendations: hydrate well, distribute protein across meals, and adjust portions weekly.", 14, y);

  return Buffer.from(pdf.output("arraybuffer"));
}
