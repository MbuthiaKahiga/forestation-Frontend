import React, { useState } from "react";
import {
  regionalPlans,
  type Priority,
  type RegionalPlan,
} from "../../Data/projectData";

const priorityClass: Record<Priority, string> = {
  High: "border-red-200 bg-red-50 text-red-700",
  Medium: "border-amber-200 bg-amber-50 text-amber-700",
  Targeted: "border-blue-200 bg-blue-50 text-blue-700",
};

const RegionalForestActionCards: React.FC = () => {
  const [selectedPlan, setSelectedPlan] = useState<RegionalPlan | null>(null);

  return (
    <section className="space-y-5">
      <div>
        <div className="inline-flex items-center rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-700">
          Regional deforestation action plans
        </div>

        <h2 className="mt-3 text-xl md:text-2xl font-semibold text-slate-900">
          Projects and measures by region
        </h2>

        <p className="mt-1 max-w-3xl text-sm leading-7 text-slate-600">
          Each region has unique deforestation risks, so the recommended projects are
          designed around local conditions such as water towers, climatic conditions,
          drylands, rangelands, lake catchments and farm forestry.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {regionalPlans.map((plan) => (
          <button
            key={plan.id}
            type="button"
            onClick={() => setSelectedPlan(plan)}
            className="group rounded-2xl border border-slate-200 bg-white p-5 text-left shadow-sm transition hover:-translate-y-0.5 hover:border-emerald-300 hover:shadow-md"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className="text-base font-semibold text-slate-900">
                  {plan.region}
                </h3>
                <p className="mt-1 text-xs text-slate-500">{plan.subtitle}</p>
              </div>

              <span
                className={`shrink-0 rounded-full border px-2.5 py-1 text-[11px] font-medium ${
                  priorityClass[plan.priority]
                }`}
              >
                {plan.priority}
              </span>
            </div>

            <div className="mt-4 space-y-2 text-xs text-slate-600">
              <p>
                <span className="font-semibold text-slate-800">Focus:</span>{" "}
                {plan.mainFocus}
              </p>
              <p>
                <span className="font-semibold text-slate-800">Projects:</span>{" "}
                {plan.projects.length} recommended projects
              </p>
              <p>
                <span className="font-semibold text-slate-800">Measures:</span>{" "}
                {plan.measures.length} reduction measures
              </p>
            </div>

            <p className="mt-4 line-clamp-3 text-xs leading-6 text-slate-600">
              {plan.summary}
            </p>

            <div className="mt-4 text-xs font-semibold text-emerald-700 group-hover:text-emerald-800">
              View regional plan →
            </div>
          </button>
        ))}
      </div>

      {selectedPlan && (
        <div className="fixed inset-0 z-50 flex justify-end bg-slate-900/40">
          <button
            type="button"
            aria-label="Close regional plan drawer"
            className="absolute inset-0 cursor-default"
            onClick={() => setSelectedPlan(null)}
          />

          <aside className="relative h-full w-full max-w-2xl overflow-y-auto bg-white shadow-2xl">
            <div className="sticky top-0 z-10 border-b border-slate-200 bg-white px-5 py-4">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span
                    className={`inline-flex rounded-full border px-2.5 py-1 text-[11px] font-medium ${
                      priorityClass[selectedPlan.priority]
                    }`}
                  >
                    {selectedPlan.priority} priority
                  </span>

                  <h3 className="mt-3 text-xl font-semibold text-slate-900">
                    {selectedPlan.region}
                  </h3>

                  <p className="mt-1 text-sm text-slate-500">
                    {selectedPlan.subtitle}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedPlan(null)}
                  className="rounded-full border border-slate-200 px-3 py-1.5 text-sm text-slate-600 hover:bg-slate-50"
                >
                  Close
                </button>
              </div>
            </div>

            <div className="space-y-6 px-5 py-5">
              <div>
                <h4 className="text-sm font-semibold text-slate-900">
                  Regional summary
                </h4>
                <p className="mt-2 text-sm leading-7 text-slate-600">
                  {selectedPlan.summary}
                </p>
              </div>

              <div>
                <h4 className="text-sm font-semibold text-slate-900">
                  Priority counties
                </h4>

                <div className="mt-3 flex flex-wrap gap-2">
                  {selectedPlan.counties.map((county) => (
                    <span
                      key={county}
                      className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700"
                    >
                      {county}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="text-sm font-semibold text-slate-900">
                  Recommended projects
                </h4>

                <div className="mt-3 space-y-4">
                  {selectedPlan.projects.map((project) => (
                    <div
                      key={project.title}
                      className="rounded-2xl border border-slate-200 bg-slate-50 p-4"
                    >
                      <h5 className="font-semibold text-slate-900">
                        {project.title}
                      </h5>

                      <p className="mt-2 text-sm leading-7 text-slate-600">
                        {project.description}
                      </p>

                      <div className="mt-4 grid gap-4 md:grid-cols-2">
                        <div>
                          <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                            Key actions
                          </p>
                          <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-slate-600">
                            {project.actions.map((action) => (
                              <li key={action}>{action}</li>
                            ))}
                          </ul>
                        </div>

                        <div>
                          <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                            Tracking indicators
                          </p>
                          <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-slate-600">
                            {project.indicators.map((indicator) => (
                              <li key={indicator}>{indicator}</li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="text-sm font-semibold text-slate-900">
                  Deforestation reduction measures
                </h4>

                <div className="mt-3 grid gap-3 md:grid-cols-2">
                  {selectedPlan.measures.map((measure) => (
                    <div
                      key={measure}
                      className="rounded-xl border border-emerald-100 bg-emerald-50 px-4 py-3 text-sm leading-6 text-emerald-900"
                    >
                      {measure}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </aside>
        </div>
      )}
    </section>
  );
};

export default RegionalForestActionCards;