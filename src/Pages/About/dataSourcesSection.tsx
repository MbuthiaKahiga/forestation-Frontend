import React from "react";

const DataSourcesSection: React.FC = () => {
  return (
    <section className="mx-auto max-w-7xl px-4 py-6">
      <div className="rounded-2xl border border-slate-200 bg-white p-6">
        <div className="flex items-start justify-between gap-4 flex-col md:flex-row">
          <div>
            <h2 className="text-lg font-semibold text-slate-900">
              Data sources
            </h2>
            <p className="mt-1 text-sm text-slate-600 max-w-3xl">
              ForestWatch uses open remote sensing datasets and public reference layers. The
              platform clearly labels which source was used for each time period.
            </p>
          </div>

          <span className="inline-flex items-center rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs text-slate-700">
            Transparent source labeling
          </span>
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-3">
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
            <p className="text-xs text-slate-500">Sentinel (2015–present)</p>
            <p className="mt-2 text-sm text-slate-700 leading-relaxed">
              Higher spatial resolution (10m) imagery used for recent forest change estimation
              and monitoring.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
            <p className="text-xs text-slate-500">Hansen / GFW (2001–2014)</p>
            <p className="mt-2 text-sm text-slate-700 leading-relaxed">
              Global tree cover loss product (30m) used to provide historic context for
              longer-term trends (optional until added to the prototype).
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
            <p className="text-xs text-slate-500">Reference layers</p>
            <p className="mt-2 text-sm text-slate-700 leading-relaxed">
              Kenya boundaries (regions/counties) and (future) gazetted forest layers for
              forest-level analytics.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DataSourcesSection;
