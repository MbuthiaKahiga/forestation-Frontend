import React from "react";

const StakeholdersSection: React.FC = () => {
  return (
    <section className="mx-auto max-w-7xl px-4 py-6">
      <div className="rounded-2xl border border-slate-200 bg-white p-6">
        <h2 className="text-lg font-semibold text-slate-900">
          Intended users
        </h2>
        <p className="mt-2 text-sm text-slate-600 max-w-3xl leading-relaxed">
          The platform is designed for stakeholders who need reliable summaries of forest change
          to support planning, reporting, and conservation strategy.
        </p>

        <div className="mt-5 grid gap-4 md:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
            <p className="text-sm font-semibold text-slate-900">Government & agencies</p>
            <p className="mt-1 text-sm text-slate-700">
              Kenya Forest Service (KFS), county governments, environment departments.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
            <p className="text-sm font-semibold text-slate-900">Research & partners</p>
            <p className="mt-1 text-sm text-slate-700">
              KEFRI, universities, NGOs, donors and climate programs needing reporting-ready statistics.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default StakeholdersSection;
