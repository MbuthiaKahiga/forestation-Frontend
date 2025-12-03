// src/Components/projects/ProjectCard.tsx
import React from "react";
import type { FeaturedProject } from "../Data/projectData";

type Props = {
  project: FeaturedProject;
  baselineLossHa?: number;  // NEW: from Sentinel
};

const statusClasses: Record<FeaturedProject["status"], string> = {
  Completed:
    "bg-emerald-50 text-emerald-700 border border-emerald-200",
  "In Progress":
    "bg-amber-50 text-amber-700 border border-amber-200",
  Planned:
    "bg-sky-50 text-sky-700 border border-sky-200",
};

const ProjectCard: React.FC<Props> = ({ project, baselineLossHa }) => {
  const { county, region, hectares, status, description } = project;

  const baselineLoss = baselineLossHa ?? 0;
  const restored = project.restoredHa ?? 0;

  const hasTrend = baselineLoss > 0 && restored > 0;
  const restoredRatio = hasTrend ? Math.min(1, restored / baselineLoss) : 0;
  const restoredPctLabel = hasTrend
    ? Math.round(restoredRatio * 100)
    : undefined;

  return (
    <article className="flex flex-col rounded-2xl border border-slate-200 bg-white p-4 shadow-sm hover:shadow-md transition-shadow">
      {/* Title + status */}
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="text-sm font-semibold text-slate-900">
            {project.name}
          </h3>
          <p className="mt-1 text-[11px] text-slate-500">
            {region}
          </p>
        </div>

        <span
          className={`inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-medium ${statusClasses[status]}`}
        >
          {status}
        </span>
      </div>

      {/* County + size */}
      <div className="mt-3 flex flex-wrap items-center gap-2 text-[11px] text-slate-600">
        <span className="inline-flex items-center rounded-full bg-slate-100 px-2 py-0.5">
          <span className="mr-1 h-1.5 w-1.5 rounded-full bg-emerald-500" />
          {county} County
        </span>
        <span className="text-slate-500">
          Approx.{" "}
          <span className="font-semibold text-slate-800">
            {hectares.toLocaleString()} ha
          </span>
        </span>
      </div>

      {description && (
        <p className="mt-3 text-[11px] text-slate-600 leading-relaxed">
          {description}
        </p>
      )}

      {/* Loss → restoration spark bar */}
      {hasTrend && (
        <div className="mt-4">
          <div className="flex items-baseline justify-between text-[11px] text-slate-500 mb-1">
            <span>Restoration vs recent loss</span>
            <span>
              Targeting{" "}
              <span className="font-semibold text-slate-800">
                {restoredPctLabel}%
              </span>{" "}
              of loss
            </span>
          </div>

          <div className="h-2 w-full rounded-full bg-slate-100 overflow-hidden">
            <div
              className="h-full rounded-full bg-emerald-500"
              style={{ width: `${restoredRatio * 100}%` }}
            />
          </div>

          <div className="mt-1 flex justify-between text-[10px] text-slate-400">
            <span>
              Loss:{" "}
              <span className="text-slate-600">
                {baselineLoss.toLocaleString()} ha
              </span>
            </span>
            <span>
              Restored:{" "}
              <span className="text-slate-600">
                {restored.toLocaleString()} ha
              </span>
            </span>
          </div>
        </div>
      )}
    </article>
  );
};

export default ProjectCard;
