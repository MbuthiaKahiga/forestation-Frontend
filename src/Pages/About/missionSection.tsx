import React from "react";

const MissionSection: React.FC = () => {
  return (
    <section className="mx-auto max-w-7xl px-4 pb-6">
      <div className="grid gap-4 md:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <p className="text-xs text-slate-500">Mission</p>
          <p className="mt-2 text-sm text-slate-700 leading-relaxed">
            Provide clear, downloadable forest loss statistics that support practical planning
            and accountability across Kenya.
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <p className="text-xs text-slate-500">What ForestWatch does</p>
          <ul className="mt-2 space-y-2 text-sm text-slate-700">
            <li>• Summarizes annual forest loss over time</li>
            <li>• Ranks areas by loss for selected years</li>
            <li>• Supports CSV downloads for reporting</li>
          </ul>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <p className="text-xs text-slate-500">What’s next</p>
          <ul className="mt-2 space-y-2 text-sm text-slate-700">
            <li>• Interactive map layers</li>
            <li>• Gazetted forest analytics</li>
            <li>• More detailed county-level reporting</li>
          </ul>
        </div>
      </div>
    </section>
  );
};

export default MissionSection;
