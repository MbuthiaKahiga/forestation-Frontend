import React from "react";

const ContactSection: React.FC = () => {
  return (
    <section className="mx-auto max-w-7xl px-4 py-10">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h2 className="text-lg font-semibold text-slate-900">Contact & collaboration</h2>
          <p className="mt-2 text-sm text-slate-600 max-w-2xl leading-relaxed">
            Interested in collaborating, providing data, or validating results? ForestWatch is designed
            to evolve with stakeholder feedback and trusted reference layers.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <button className="rounded-xl bg-slate-900 text-white px-4 py-2 text-sm hover:bg-slate-800">
            Request collaboration
          </button>
          <button className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm hover:bg-slate-100">
            View data sources
          </button>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
