import React from "react";
import { FEATURED_PROJECTS } from "../../Data/data";

type Project = {
  id: string | number;
  name: string;
  region: string;
  hectares: number | string;
  status: "Completed" | "In Progress" | "Planned" | string;
  description?: string;
};

const ProjectsSection: React.FC = () => {
  return (
    <section className="rounded-2xl border border-slate-200 bg-slate-100 p-4 md:p-6 space-y-4">
      {/* Header row */}
      <div className="flex items-center justify-between gap-2">
        <h2 className="text-lg font-semibold text-slate-900">
          Highlighted restoration projects
        </h2>
        <button
          type="button"
          className="text-xs rounded-full border border-slate-300 px-3 py-1 text-slate-700 hover:bg-emerald-50 hover:border-emerald-300 hover:text-emerald-700 transition-colors"
        >
          View all projects
        </button>
      </div>

      {/* Project cards */}
      <div className="grid gap-4 md:grid-cols-3">
        {FEATURED_PROJECTS.map((project: Project) => {
          const statusClasses =
            project.status === "Completed"
              ? "bg-emerald-50 text-emerald-700 border border-emerald-200 hover:cursor-pointer"
              : project.status === "In Progress"
              ? "bg-amber-50 text-amber-700 border border-amber-200"
              : "bg-sky-50 text-sky-700 border border-sky-200";

          return (
            <article
              key={project.id}
              className="rounded-2xl border border-slate-200 bg-white p-4 space-y-2 shadow-sm"
            >
              <h3 className="text-sm font-semibold text-slate-900">
                {project.name}
              </h3>
              <p className="text-xs text-slate-500">{project.region}</p>
              <p className="text-xs text-slate-600">
                Approx.{" "}
                <span className="font-semibold">{project.hectares} hectares</span>
              </p>

              <span
                className={`inline-flex mt-1 px-2 py-1 rounded-full text-[10px] font-medium ${statusClasses}`}
              >
                {project.status}
              </span>

              {project.description && (
                <p className="text-[11px] text-slate-600">
                  {project.description}
                </p>
              )}
            </article>
          );
        })}
      </div>
    </section>
  );
};

export default ProjectsSection;
