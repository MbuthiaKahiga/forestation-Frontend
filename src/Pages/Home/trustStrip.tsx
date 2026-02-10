import React from "react";

const TrustStrip: React.FC = () => {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-4 md:p-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
        <div>
          <p className="text-sm font-semibold text-slate-900">
            Transparent data sources
          </p>
          <p className="text-sm text-slate-600 max-w-3xl">
            ForestWatch labels data sources per time period (e.g., Hansen for 2001–2014 and Sentinel for 2015–present)
            and provides downloadable county statistics for reporting.
          </p>
        </div>

        <div className="flex flex-wrap gap-2 text-xs">
          <span className="rounded-full bg-slate-100 px-3 py-1 text-slate-700">Google Earth Engine</span>
          <span className="rounded-full bg-emerald-50 px-3 py-1 text-emerald-700 border border-emerald-200">Sentinel</span>
          <span className="rounded-full bg-sky-50 px-3 py-1 text-sky-700 border border-sky-200">Hansen (optional)</span>
        </div>
      </div>
    </section>
  );
};

export default TrustStrip;
