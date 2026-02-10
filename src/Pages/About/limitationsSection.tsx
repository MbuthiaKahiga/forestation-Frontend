import React from "react";

const LimitationsSection: React.FC = () => {
  return (
    <section className="mx-auto max-w-7xl px-4 py-6">
      <div className="rounded-2xl border border-slate-200 bg-white p-6">
        <h2 className="text-lg font-semibold text-slate-900">
          Limitations & interpretation
        </h2>
        <p className="mt-2 text-sm text-slate-600 max-w-3xl leading-relaxed">
          ForestWatch provides summarized indicators derived from remote sensing. Results depend on
          definitions of forest cover, spatial resolution, and the underlying source product.
        </p>

        <ul className="mt-4 space-y-2 text-sm text-slate-700">
          <li>• Loss estimates may include plantations or mixed vegetation depending on the product definition.</li>
          <li>• Source switching (e.g., 2015) can affect year-to-year comparability.</li>
          <li>• Administrative boundaries and naming conventions must match export configurations.</li>
          <li>• This prototype focuses on summaries; detailed validation is part of future work.</li>
        </ul>
      </div>
    </section>
  );
};

export default LimitationsSection;
