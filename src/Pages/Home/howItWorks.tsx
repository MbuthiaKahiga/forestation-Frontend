import React from "react";
import { HOW_IT_WORKS } from "../../Data/data";

type Step = {
  id: string | number;
  title: string;
  text: string;
};

const HowItWorks: React.FC = () => {
  return (
    <section className="rounded-2xl border border-slate-200 bg-slate-200 p-4 md:p-6 space-y-4">
      <h2 className="text-lg font-semibold text-slate-900">
        How the data will work
      </h2>

      <p className="text-sm text-slate-600 max-w-3xl">
        {HOW_IT_WORKS.intro}
      </p>

      <div className="grid gap-4 md:grid-cols-3 text-xs text-slate-600">
        {HOW_IT_WORKS.steps.map((s: Step) => (
          <div key={s.id} className="space-y-1">
            <p className="font-semibold text-slate-900">{s.title}</p>
            <p className="text-slate-600">{s.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default HowItWorks;
