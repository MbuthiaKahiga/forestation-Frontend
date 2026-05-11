import React from "react";
import { Link } from "react-router-dom";
import RegionalForestActionCards from "../../Components/Projects/RegionalActionCards";

const RegionalForestMeasuresPage: React.FC = () => {
  return (
    <main className="min-h-screen bg-slate-50 pt-24">
      <div className="mx-auto max-w-7xl px-4 py-8 space-y-8">
        <section className="space-y-3 space-x-10">
          <Link
            to="/projects"
            className="inline-flex text-sm font-medium text-emerald-700 hover:text-emerald-800"
          >
            ← Back to projects
          </Link>


          <h1 className="text-3xl md:text-4xl font-semibold tracking-tight text-slate-900">
            Regional restoration measures
          </h1>

          <p className="max-w-3xl text-sm md:text-base leading-7 text-slate-600">
            Explore region-specific projects and practical measures that can
            help reduce deforestation across Kenya. Each regional card opens a
            detailed drawer with priority counties, recommended projects, key
            actions and tracking indicators.
          </p>
        </section>

        <RegionalForestActionCards />
      </div>
    </main>
  );
};

export default RegionalForestMeasuresPage;