import React from "react";
import { HERO, KEY_STATS } from "../../Data/data";

type KeyStat = {
  id: string | number;
  title: string;
  value: string | number;
  note?: string;
};

const HeroSection: React.FC = () => {
  return (
    <section className="grid gap-10 lg:grid-cols-[minmax(0,2fr)_minmax(0,1.4fr)] items-start">
      {/* Left: intro + CTAs */}
      <div className="space-y-6">
        {/* Prelabel pill */}
        <span className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-700">
          {HERO.prelabel}
        </span>

        {/* Title + subtitle */}
        <div className="space-y-3">
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-semibold tracking-tight text-slate-900">
            {HERO.title.replace("satellite data", "")}
            <span className="text-emerald-600"> satellite data</span>.
          </h1>
          <p className="text-slate-600 text-sm md:text-base max-w-xl">
            {HERO.subtitle}
          </p>
        </div>

        {/* CTAs */}
        <div className="flex flex-wrap gap-3">
          <button className="rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-emerald-500 transition-colors">
            {HERO.ctaPrimary}
          </button>
          <button className="rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors">
            {HERO.ctaSecondary}
          </button>
        </div>

        {/* GEE / demo note */}
        <p className="text-[11px] text-slate-500 max-w-md">
          This is a demo frontend. Map layers, statistics and downloadable
          reports will be powered by Google Earth Engine and Google Cloud
          Storage once the backend is connected.
        </p>
      </div>

      {/* Right: key stats */}
      <div className="grid gap-4 sm:grid-cols-2">
        {KEY_STATS.map((s: KeyStat) => (
          <div
            key={s.id}
            className="rounded-2xl border border-slate-200 bg-white shadow-sm p-4"
          >
            <p className="text-xs text-slate-500 mb-1">{s.title}</p>
            <p className="text-3xl font-semibold text-emerald-600">
              {s.value}
            </p>
            {s.note && (
              <p className="mt-2 text-[11px] text-slate-500">{s.note}</p>
            )}
          </div>
        ))}
      </div>
    </section>
  );
};

export default HeroSection;
