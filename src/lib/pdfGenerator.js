import jsPDF from "jspdf";

// ─── Brand Palette ────────────────────────────────────────────────────────────
const COLORS = {
  primary:     [22,  163, 74],   // emerald-600
  primaryDark: [15,  118, 51],   // emerald-700
  accent:      [134, 239, 172],  // emerald-300
  dark:        [15,  23,  42],   // slate-900
  mid:         [51,  65,  85],   // slate-700
  muted:       [100, 116, 139],  // slate-500
  light:       [241, 245, 249],  // slate-100
  white:       [255, 255, 255],
  divider:     [226, 232, 240],  // slate-200
  mealColors: {
    breakfast: [251, 146, 60],   // orange-400
    lunch:     [52,  211, 153],  // emerald-400
    snack:     [167, 139, 250],  // violet-400
    dinner:    [96,  165, 250],  // blue-400
  },
};

// ─── Helpers ──────────────────────────────────────────────────────────────────
function rgb(pdf, [r, g, b]) { pdf.setTextColor(r, g, b); }
function fill(pdf, [r, g, b]) { pdf.setFillColor(r, g, b); }
function stroke(pdf, [r, g, b]) { pdf.setDrawColor(r, g, b); }

function roundRect(pdf, x, y, w, h, r = 3) {
  pdf.roundedRect(x, y, w, h, r, r, "F");
}

function pill(pdf, x, y, label, bgColor, textColor = COLORS.white) {
  const pad = 3.5;
  fill(pdf, bgColor);
  stroke(pdf, bgColor);
  pdf.setFontSize(7.5);
  const tw = pdf.getTextWidth(label);
  pdf.roundedRect(x, y - 4.5, tw + pad * 2, 6.5, 2, 2, "FD");
  rgb(pdf, textColor);
  pdf.setFont("helvetica", "bold");
  pdf.text(label, x + pad, y);
}

function hrLine(pdf, y, color = COLORS.divider) {
  stroke(pdf, color);
  pdf.setLineWidth(0.3);
  pdf.line(14, y, 196, y);
}

// ─── Cover Header ─────────────────────────────────────────────────────────────
function drawHeader(pdf, user) {
  // Full-width gradient-style banner
  fill(pdf, COLORS.primaryDark);
  pdf.rect(0, 0, 210, 38, "F");
  fill(pdf, COLORS.primary);
  roundRect(pdf, 0, 0, 210, 34, 0);

  // Decorative circle cluster
  fill(pdf, [255, 255, 255, 0.06]);
  pdf.setGState(new pdf.GState({ opacity: 0.08 }));
  pdf.circle(185, 8, 22, "F");
  pdf.circle(175, 30, 14, "F");
  pdf.setGState(new pdf.GState({ opacity: 1 }));

  // Title
  pdf.setFont("helvetica", "bold");
  pdf.setFontSize(20);
  rgb(pdf, COLORS.white);
  pdf.text("AI Nutrition Plan", 14, 16);

  // Subtitle
  pdf.setFont("helvetica", "normal");
  pdf.setFontSize(9.5);
  rgb(pdf, COLORS.accent);
  pdf.text("Personalised · Science-backed · Results-driven", 14, 24);

  // User name badge (top-right)
  if (user?.name) {
    pdf.setFont("helvetica", "bold");
    pdf.setFontSize(8.5);
    const nameLabel = `  ${user.name}  `;
    const nameW = pdf.getTextWidth(nameLabel) + 4;
    fill(pdf, COLORS.white);
    pdf.roundedRect(196 - nameW, 6, nameW, 8, 2, 2, "F");
    rgb(pdf, COLORS.primaryDark);
    pdf.text(nameLabel, 196 - nameW + 2, 12);
  }
}

// ─── Metrics Strip ────────────────────────────────────────────────────────────
function drawMetrics(pdf, metrics, y) {
  const items = [
    { label: "BMI",    value: metrics?.bmi   ?? "—" },
    { label: "IBW",    value: metrics?.ibw   ? `${metrics.ibw} kg` : "—" },
    { label: "BMR",    value: metrics?.bmr   ?? "—" },
    { label: "TDEE",   value: metrics?.tdee  ?? "—" },
    { label: "Target", value: metrics?.targetCalories ? `${metrics.targetCalories} kcal` : "—" },
  ];

  const cardW = 34;
  const gap   = 3.2;
  const startX = 14;

  items.forEach((item, i) => {
    const x = startX + i * (cardW + gap);
    fill(pdf, COLORS.light);
    roundRect(pdf, x, y, cardW, 18, 3);

    // Value
    pdf.setFont("helvetica", "bold");
    pdf.setFontSize(11);
    rgb(pdf, COLORS.dark);
    pdf.text(String(item.value), x + cardW / 2, y + 9, { align: "center" });

    // Label
    pdf.setFont("helvetica", "normal");
    pdf.setFontSize(7.5);
    rgb(pdf, COLORS.muted);
    pdf.text(item.label, x + cardW / 2, y + 15, { align: "center" });
  });

  return y + 26;
}

// ─── Goal Badge ───────────────────────────────────────────────────────────────
function drawGoalBadge(pdf, user, y) {
  if (!user?.goal) return y;
  pdf.setFont("helvetica", "normal");
  pdf.setFontSize(9);
  rgb(pdf, COLORS.muted);
  pdf.text("Goal:", 14, y);
  pill(pdf, 26, y, user.goal.toUpperCase(), COLORS.primary);
  return y + 8;
}

// ─── Section Heading ──────────────────────────────────────────────────────────
function drawSectionHeading(pdf, title, y) {
  fill(pdf, COLORS.dark);
  pdf.rect(14, y, 3, 7, "F");
  pdf.setFont("helvetica", "bold");
  pdf.setFontSize(12);
  rgb(pdf, COLORS.dark);
  pdf.text(title, 20, y + 6);
  return y + 12;
}

// ─── Meal Card ────────────────────────────────────────────────────────────────
function drawMealCard(pdf, mealKey, meal, y) {
  const color = COLORS.mealColors[mealKey] || COLORS.primary;
  const pageH = 297;
  const cardMinH = 22;

  if (y > pageH - cardMinH - 20) {
    pdf.addPage();
    y = 20;
  }

  // Card background
  fill(pdf, COLORS.light);
  const startY = y;

  // Left accent bar
  fill(pdf, color);
  pdf.rect(14, y, 4, 8, "F");

  // Meal name + time
  pdf.setFont("helvetica", "bold");
  pdf.setFontSize(11);
  rgb(pdf, COLORS.dark);
  pdf.text(mealKey.charAt(0).toUpperCase() + mealKey.slice(1), 22, y + 6);

  if (meal?.time) {
    pdf.setFont("helvetica", "normal");
    pdf.setFontSize(8.5);
    rgb(pdf, COLORS.muted);
    pdf.text(`⏱  ${meal.time}`, 160, y + 6);
  }
  y += 11;

  // Column headers
  hrLine(pdf, y, COLORS.divider);
  y += 3.5;
  pdf.setFont("helvetica", "bold");
  pdf.setFontSize(7.5);
  rgb(pdf, COLORS.muted);
  const cols = { name: 18, qty: 95, kcal: 118, prot: 141, carb: 158, fat: 175 };
  pdf.text("FOOD",     cols.name, y);
  pdf.text("QTY",      cols.qty,  y);
  pdf.text("KCAL",     cols.kcal, y);
  pdf.text("PROTEIN",  cols.prot, y);
  pdf.text("CARBS",    cols.carb, y);
  pdf.text("FAT",      cols.fat,  y);
  y += 2.5;
  hrLine(pdf, y, COLORS.divider);
  y += 4;

  // Rows
  (meal?.foods || []).forEach((food, idx) => {
    if (y > pageH - 20) { pdf.addPage(); y = 20; }

    if (idx % 2 === 0) {
      fill(pdf, [248, 250, 252]);
      pdf.rect(14, y - 3.5, 182, 7, "F");
    }

    pdf.setFont("helvetica", "normal");
    pdf.setFontSize(8.5);
    rgb(pdf, COLORS.dark);

    const name = food.name?.length > 28 ? food.name.slice(0, 26) + "…" : (food.name ?? "");
    pdf.text(name, cols.name, y);

    rgb(pdf, COLORS.mid);
    pdf.text(`${food.quantity ?? 0}g`,   cols.qty,  y);
    pdf.text(`${food.calories ?? 0}`,    cols.kcal, y);
    pdf.text(`${food.protein  ?? 0}g`,   cols.prot, y);
    pdf.text(`${food.carbs    ?? 0}g`,   cols.carb, y);
    pdf.text(`${food.fat      ?? 0}g`,   cols.fat,  y);

    y += 7;
  });

  y += 4;
  hrLine(pdf, y, COLORS.divider);
  y += 8;

  return y;
}

// ─── Daily Summary Card ───────────────────────────────────────────────────────
function drawSummary(pdf, summary, y) {
  if (y > 260) { pdf.addPage(); y = 20; }

  fill(pdf, COLORS.primary);
  roundRect(pdf, 14, y, 182, 28, 4);

  const macros = [
    { label: "Calories",  value: `${summary?.totalCalories ?? 0} kcal` },
    { label: "Protein",   value: `${summary?.protein       ?? 0}g`     },
    { label: "Carbs",     value: `${summary?.carbs         ?? 0}g`     },
    { label: "Fat",       value: `${summary?.fat           ?? 0}g`     },
  ];
  const col = 182 / macros.length;

  macros.forEach((m, i) => {
    const cx = 14 + col * i + col / 2;
    pdf.setFont("helvetica", "bold");
    pdf.setFontSize(13);
    rgb(pdf, COLORS.white);
    pdf.text(m.value, cx, y + 13, { align: "center" });
    pdf.setFont("helvetica", "normal");
    pdf.setFontSize(7.5);
    rgb(pdf, COLORS.accent);
    pdf.text(m.label.toUpperCase(), cx, y + 21, { align: "center" });
  });

  return y + 36;
}

// ─── Recommendations ──────────────────────────────────────────────────────────
function drawRecommendations(pdf, recs = [], y) {
  if (!recs.length) {
    recs = [
      "Stay well-hydrated — aim for 8–10 glasses of water per day.",
      "Distribute protein intake evenly across all meals for optimal muscle synthesis.",
      "Review and adjust portion sizes every week based on progress.",
    ];
  }
  if (y > 250) { pdf.addPage(); y = 20; }

  y = drawSectionHeading(pdf, "Recommendations", y);

  recs.forEach((rec, i) => {
    if (y > 278) { pdf.addPage(); y = 20; }
    fill(pdf, COLORS.primary);
    pdf.circle(17, y - 1.2, 1.8, "F");
    pdf.setFont("helvetica", "normal");
    pdf.setFontSize(9);
    rgb(pdf, COLORS.mid);
    const lines = pdf.splitTextToSize(rec, 170);
    pdf.text(lines, 22, y);
    y += lines.length * 5.5 + 3;
  });

  return y;
}

// ─── Footer ───────────────────────────────────────────────────────────────────
function drawFooter(pdf) {
  const total = pdf.getNumberOfPages();
  for (let i = 1; i <= total; i++) {
    pdf.setPage(i);
    fill(pdf, COLORS.dark);
    pdf.rect(0, 288, 210, 9, "F");
    pdf.setFont("helvetica", "normal");
    pdf.setFontSize(7.5);
    rgb(pdf, COLORS.muted);
    pdf.text("AI Nutrition Plan — For personal use only. Consult a dietitian before making dietary changes.", 14, 293.5);
    rgb(pdf, COLORS.muted);
    pdf.text(`Page ${i} / ${total}`, 196, 293.5, { align: "right" });
  }
}

// ─── Public: Server-side PDF ──────────────────────────────────────────────────
export function buildServerPdf({ user, metrics, plan, recommendations }) {
  const pdf = new jsPDF({ unit: "mm", format: "a4" });

  // ── Page 1 ──
  drawHeader(pdf, user);
  let y = 46;

  y = drawGoalBadge(pdf, user, y);
  y += 2;
  y = drawMetrics(pdf, metrics, y);

  hrLine(pdf, y, COLORS.divider);
  y += 8;

  y = drawSectionHeading(pdf, "Meal Plan", y);

  for (const mealKey of ["breakfast", "lunch", "snack", "dinner"]) {
    const meal = plan?.[mealKey] || {};
    y = drawMealCard(pdf, mealKey, meal, y);
  }

  y = drawSectionHeading(pdf, "Daily Totals", y);
  y = drawSummary(pdf, plan?.dailySummary, y);
  y += 4;

  y = drawRecommendations(pdf, recommendations, y);

  drawFooter(pdf);

  return Buffer.from(pdf.output("arraybuffer"));
}

// ─── Public: Client-side HTML → PDF ──────────────────────────────────────────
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
  const pageWidth  = pdf.internal.pageSize.getWidth();
  const pageHeight = pdf.internal.pageSize.getHeight();
  const imageHeight = (canvas.height * pageWidth) / canvas.width;
  let heightLeft = imageHeight;
  let position   = 0;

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