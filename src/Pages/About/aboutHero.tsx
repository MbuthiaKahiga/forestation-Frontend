import React from "react";

const AboutHero: React.FC = () => {
  return (
    <section className="mx-auto max-w-7xl px-4 py-10">
      <div className="rounded-3xl border border-slate-200 bg-white p-8 md:p-10 shadow-sm">
        <div className="flex flex-col gap-4">
          <div className="inline-flex items-center gap-2 text-xs text-slate-600">
            <span className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 hover:cursor-pointer hover:bg-slate-200">
              ForestWatch
            </span>
            <span className="rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-emerald-700 hover:cursor-pointer hover:bg-emerald-200">
              GEE-powered monitoring
            </span>
          </div>

          <h1 className="text-2xl md:text-4xl font-semibold text-slate-900">
            About ForestWatch
          </h1>

          <p className="max-w-3xl text-sm md:text-base text-slate-600 leading-relaxed">
            ForestWatch is a web platform that summarizes forest cover loss trends in
            Kenya using remote sensing and Google Earth Engine. It is designed to support
            evidence-based decision-making for conservation, restoration planning, and public
            reporting.
          </p>

          <div className="flex flex-wrap gap-2 pt-2 text-xs text-slate-600">
            <span className="rounded-full bg-slate-100 px-3 py-1 hover:cursor-pointer">
              Kenya focus
            </span>
            <span className="rounded-full bg-slate-100 px-3 py-1 hover:cursor-pointer">
              Loss trends & downloads
            </span>
            <span className="rounded-full bg-slate-100 px-3 py-1 hover:cursor-pointer">
              Maps (next phase)
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutHero;
