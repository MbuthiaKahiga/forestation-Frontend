import React, { useEffect, useState } from "react";
import { MapContainer, TileLayer, GeoJSON as LeafletGeoJSON } from "react-leaflet";
import L, { Layer } from "leaflet";
import type { Feature, FeatureCollection, Geometry } from "geojson";

const MapPreview: React.FC = () => {
  const [forestFeatures, setForestFeatures] = useState<FeatureCollection<Geometry, any> | null>(null);
  const [error, setError] = useState<string | null>(null);

  // Kenya approximate centre [lat, lng]
  const kenyaCenter: [number, number] = [0.0236, 37.9062];

  useEffect(() => {
    const loadGeoJSON = async () => {
      try {
        const res = await fetch("/data/kenya_forest_cover_loss_2023.geojson");
        if (!res.ok) {
          throw new Error(`HTTP ${res.status}`);
        }
        const data = (await res.json()) as FeatureCollection<Geometry, any>;
        setForestFeatures(data);
      } catch (err) {
        console.error("Failed to load GeoJSON:", err);
        setError("Could not load forest data.");
      }
    };

    loadGeoJSON();
  }, []);

  // Simple style for now (we can add color scale later)
  const styleFeature = () => ({
    color: "#16a34a",       // outline
    weight: 1,
    opacity: 0.9,
    fillColor: "#22c55e",   // fill
    fillOpacity: 0.3,
  });

  const onEachFeature = (feature: Feature<Geometry, any>, layer: Layer) => {
    const props = feature.properties || {};
    const county = props.county ?? props.ADM1_NAME ?? "Unknown county";

    const forestHa = props["forest_ha_2023"] ?? "N/A";
    const lossHa = props["loss_ha_2023_2023"] ?? "N/A";

    const html = `
      <div>
        <strong>${county}</strong><br/>
        Forest 2023: ${forestHa} ha<br/>
        Loss 2023: ${lossHa} ha
      </div>
    `;

    (layer as any).bindPopup(html);
  };

  return (
    <section className="rounded-2xl border border-slate-200 bg-slate-100 p-4 md:p-6 space-y-4">
      <div className="flex items-center justify-between gap-2">
        <h2 className="text-lg font-semibold text-slate-900">Map preview</h2>
        <button
          type="button"
          className="text-xs rounded-full border border-slate-300 px-3 py-1 text-slate-700 hover:bg-emerald-50 hover:border-emerald-300 hover:text-emerald-700 transition-colors"
        >
          Open full map
        </button>
      </div>

      <div className="rounded-xl border border-dashed border-emerald-200 bg-white h-56 md:h-64 overflow-hidden flex items-center justify-center">
        {error && (
          <p className="text-xs text-red-500">{error}</p>
        )}

        {!error && !forestFeatures && (
          <p className="text-xs text-slate-500">Loading forest data…</p>
        )}

        {!error && forestFeatures && (
          <MapContainer
            center={kenyaCenter}
            zoom={6}
            className="h-full w-full"
            scrollWheelZoom={false}
          >
            <TileLayer
              attribution='&copy; OpenStreetMap contributors'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />

            <LeafletGeoJSON
              data={forestFeatures}
              style={styleFeature}
              onEachFeature={onEachFeature}
            />
          </MapContainer>
        )}
      </div>
    </section>
  );
};

export default MapPreview;
