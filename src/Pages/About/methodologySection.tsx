import React from "react";

const MethodologySection: React.FC = () => {
  return (
    <section className="mx-auto max-w-7xl px-4 py-6">
      <div className="rounded-2xl border border-slate-200 bg-white p-6">
        <h2 className="text-lg font-semibold text-slate-900">Methodology overview</h2>
        <p className="mt-2 text-sm text-slate-600 max-w-3xl leading-relaxed">
          ForestWatch summarizes annual loss statistics by processing satellite-derived forest
          change products, aggregating loss area (ha) across administrative units, and exporting
          results as downloadable tables for reporting.
        </p>

        <div className="mt-5 grid gap-4 md:grid-cols-3">
          <div className="rounded-2xl border border-slate-200 p-4">
            <p className="text-xs text-slate-500">1. Acquire</p>
            <p className="mt-2 text-sm text-slate-700">
              Load forest change layers and Kenya boundary features for aggregation.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 p-4">
            <p className="text-xs text-slate-500">2. Process</p>
            <p className="mt-2 text-sm text-slate-700">
              Compute yearly loss area in hectares and summarize results by region/county.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 p-4">
            <p className="text-xs text-slate-500">3. Publish</p>
            <p className="mt-2 text-sm text-slate-700">
              Export CSVs, power dashboards, and support future map layers for visual analysis.
            </p>
          </div>
        </div>

        <div className="mt-6 rounded-2xl border border-amber-200 bg-amber-50 p-4">
          <p className="text-sm text-amber-900 font-medium">Note</p>
          <p className="mt-1 text-sm text-amber-900/90 leading-relaxed">
            Comparability across years may vary when mixing sources (e.g., Hansen vs Sentinel).
            ForestWatch labels the source per year to support transparent interpretation.
          </p>
        </div>
      </div>
    </section>
  );
};

export default MethodologySection;
