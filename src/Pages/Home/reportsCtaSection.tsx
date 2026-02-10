import React from "react";
import SectionHeader from "../../Components/sectionHeader";

const ReportsCtaSection: React.FC = () => {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-4 md:p-6 space-y-4">
      <SectionHeader
        title="Downloadable forest loss reports"
        subtitle="Access official loss series, year-by-year county rankings, and CSV exports for analysis and reporting."
        actionLabel="Open reports"
        actionHref="/report"
      />

      <div className="grid gap-4 md:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
          <p className="text-xs text-slate-500">Year selector</p>
          <p className="mt-2 text-sm text-slate-700">
            Switch between years and see ranked county loss tables.
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
          <p className="text-xs text-slate-500">CSV exports</p>
          <p className="mt-2 text-sm text-slate-700">
            Download year reports or full time series for offline use.
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
          <p className="text-xs text-slate-500">Method note</p>
          <p className="mt-2 text-sm text-slate-700">
            Source changes are clearly flagged to support interpretation.
          </p>
        </div>
      </div>
    </section>
  );
};

export default ReportsCtaSection;
