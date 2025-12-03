import React from "react";
import { FEATURED_PROJECTS } from "../../Data/projectData";
import ProjectCard from "../../Components/projectCard";
import { useSentinelLossByCounty } from "../../Hook/useSentinelLossByCounty";

const TARGET_YEAR = 2023; // choose which year of loss to show

const ProjectsPage: React.FC = () => {
  const { loading, error, rowsByCounty } = useSentinelLossByCounty(TARGET_YEAR);

  return (
    <main className="min-h-screen bg-slate-50 pt-24">
      <div className="mx-auto max-w-7xl px-4 py-8 space-y-6">
        <section className="space-y-2">
          <h1 className="text-2xl md:text-3xl font-semibold text-slate-900">
            Restoration projects
          </h1>
          <p className="text-sm text-slate-600 max-w-2xl">
            A snapshot of key restoration and conservation projects.
            Baseline loss values are derived from Sentinel-based forest loss
            statistics for {TARGET_YEAR}, where available.
          </p>

          {loading && (
            <p className="text-xs text-slate-500">
              Loading Sentinel loss statistics…
            </p>
          )}
          {error && (
            <p className="text-xs text-red-500">
              Failed to load Sentinel data: {error}
            </p>
          )}
        </section>

        {/* Project cards */}
        <section className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {FEATURED_PROJECTS.map((project) => {
            const key = project.county.toLowerCase();
            const countyRows = rowsByCounty.get(key) ?? [];

            // if multiple rows per county for the same year, we can sum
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
        </section>
      </div>
    </main>
  );
};

export default ProjectsPage;
