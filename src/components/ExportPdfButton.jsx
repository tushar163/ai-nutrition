"use client";

import { useState } from "react";
import { exportElementToPdf } from "@/lib/pdfGenerator";

export default function ExportPdfButton({ disabled, savedPlanId }) {
  const [loading, setLoading] = useState(false);

  async function exportPdf() {
    setLoading(true);
    try {
      await exportElementToPdf("nutrition-print", "ai-nutrition-plan.pdf");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex flex-wrap gap-2">
      {/* <button
        type="button"
        disabled={disabled || loading}
        onClick={exportPdf}
        className="rounded-lg border border-stone-300 bg-white px-4 py-3 text-sm font-semibold text-stone-900 hover:border-stone-500 disabled:opacity-60"
      >
        {loading ? "Exporting..." : "Export PDF"}
      </button> */}
      {savedPlanId ? (
        <a
          href={`/api/export-pdf?planId=${savedPlanId}`}
          className="rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-800 hover:bg-emerald-100"
        >
          Download saved PDF
        </a>
      ) : null}
    </div>
  );
}
