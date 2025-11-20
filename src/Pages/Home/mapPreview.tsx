import React from "react";

const MapPreview: React.FC = () => {
  return (
    // Gray-ish section wrapper to visually separate from the pure white hero
    <section className="rounded-2xl border border-slate-200 bg-slate-100 p-4 md:p-6 space-y-4">
      {/* Header row */}
      <div className="flex items-center justify-between gap-2">
        <h2 className="text-lg font-semibold text-slate-900">
          Map preview
        </h2>
        <button
          type="button"
          className="text-xs rounded-full border border-slate-300 px-3 py-1 text-slate-700 hover:bg-emerald-50 hover:border-emerald-300 hover:text-emerald-700 transition-colors"
        >
          Open full map
        </button>
      </div>

      {/* Map container (this is where the real map will be mounted) */}
      <div className="rounded-xl border border-dashed border-emerald-200 bg-white h-56 md:h-64 flex items-center justify-center">
        <p className="text-xs md:text-sm text-slate-600 text-center max-w-sm">
          Forest cover and deforestation map for Kenya will appear here.
          In production, this panel will render Google Earth Engine tiles
          or pre-generated map layers (e.g. via Leaflet or a GEE App)
          showing county-level loss and trends.
        </p>
      </div>
    </section>
  );
};

export default MapPreview;
