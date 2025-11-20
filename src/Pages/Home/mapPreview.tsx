import React from "react";
import { MapContainer, TileLayer } from "react-leaflet";

const MapPreview: React.FC = () => {
  const kenyaCenter: [number, number] = [0.0236, 37.9062];

  return (
    
    <section className="rounded-2xl border border-slate-200 bg-slate-100 p-4 md:p-6 space-y-4">
 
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

      {/* Map container */}
      <div className="rounded-xl border border-dashed border-emerald-200 bg-white h-56 md:h-64 overflow-hidden">
        <MapContainer
          center={kenyaCenter}
          zoom={6}
          className="h-full w-full"
          scrollWheelZoom={false}
        >
          {/* For now: OpenStreetMap. Later: your GEE tiles */}
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OSM</a>'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
        </MapContainer>
      </div>
    </section>
  );
};

export default MapPreview;
