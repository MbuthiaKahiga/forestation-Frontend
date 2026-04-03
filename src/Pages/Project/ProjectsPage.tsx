import React from "react";
import { FEATURED_PROJECTS } from "../../Data/projectData";
import ProjectCard from "../../Components/projectCard";
import { useSentinelLossByCounty } from "../../Hook/useSentinelLossByCounty";
import DeforestationPredictionDashboard from "../../Components/Charts/DeforestationPredictionDashboard";

const TARGET_YEAR = 2023;

const ProjectsPage: React.FC = () => {
  const { loading, error, rowsByCounty } = useSentinelLossByCounty(TARGET_YEAR);

  return (
    <main className="min-h-screen bg-slate-50 pt-24">
      <div className="mx-auto max-w-7xl px-4 py-8 space-y-10">
        <section className="space-y-3">
          <div className="inline-flex items-center rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-700">
            Forest restoration and prediction insights
          </div>

          <h1 className="text-3xl md:text-4xl font-semibold tracking-tight text-slate-900">
            Restoration projects
          </h1>

          <p className="max-w-3xl text-sm md:text-base leading-7 text-slate-600">
            Explore featured restoration initiatives together with national,
            regional, and county-level forest loss prediction insights. Baseline
            loss values are derived from Sentinel-based forest loss statistics for{" "}
            {TARGET_YEAR}, where available.
          </p>

          {loading && (
            <p className="text-sm text-slate-500">
              Loading Sentinel loss statistics…
            </p>
          )}

          {error && (
            <p className="text-sm text-red-600">
              Failed to load Sentinel data: {error}
            </p>
          )}
        </section>

        <section className="space-y-4">
          <div>
            <h2 className="text-xl md:text-2xl font-semibold text-slate-900">
              Featured restoration projects
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              A snapshot of selected restoration efforts and their county-level
              baseline forest loss context.
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {FEATURED_PROJECTS.map((project) => {
              const key = project.county.toLowerCase();
              const countyRows = rowsByCounty.get(key) ?? [];

              const baselineLossHa = countyRows.reduce(
                (sum, row) => sum + row.lossHa,
                0
              );

              return (
                <ProjectCard
                  key={project.id}
                  project={project}
                  baselineLossHa={baselineLossHa || undefined}
                />
              );
            })}
          </div>
        </section>

        <section className="mt-10">
          <DeforestationPredictionDashboard />
        </section>
      </div>
    </main>
  );
};

export default ProjectsPage;