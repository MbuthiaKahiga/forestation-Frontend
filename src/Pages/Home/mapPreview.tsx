import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  MapContainer,
  TileLayer,
  GeoJSON as LeafletGeoJSON,
  useMap,
} from "react-leaflet";
import L from "leaflet";
import type { Feature, FeatureCollection, Geometry } from "geojson";
import "leaflet/dist/leaflet.css";

type MetricKey = "loss" | "forest";

function getMetricValue(feature: Feature<Geometry, any>, metric: MetricKey) {
  const props = feature.properties || {};

  if (metric === "forest") {
    return Number(props["forest_ha_2023"] ?? 0);
  }

  return Number(props["loss_ha_2023_2023"] ?? 0);
}

function getColor(value: number, metric: MetricKey) {
  if (metric === "forest") {
    return value > 100000
      ? "#14532d"
      : value > 50000
      ? "#166534"
      : value > 20000
      ? "#15803d"
      : value > 5000
      ? "#22c55e"
      : "#bbf7d0";
  }

  return value > 50000
    ? "#7f1d1d"
    : value > 10000
    ? "#dc2626"
    : value > 5000
    ? "#f97316"
    : value > 1000
    ? "#facc15"
    : "#dcfce7";
}

function Legend({ metric }: { metric: MetricKey }) {
  const map = useMap();

  useEffect(() => {
    const legend = new L.Control({ position: "bottomright" });

    legend.onAdd = () => {
      const div = L.DomUtil.create("div", "info legend");
      div.style.background = "white";
      div.style.padding = "10px 12px";
      div.style.borderRadius = "12px";
      div.style.boxShadow = "0 2px 10px rgba(0,0,0,0.12)";
      div.style.fontSize = "12px";
      div.style.lineHeight = "18px";

      const grades =
        metric === "forest"
          ? [0, 5000, 20000, 50000, 100000]
          : [0, 1000, 5000, 10000, 50000];

      div.innerHTML = `<div style="font-weight:600; margin-bottom:6px;">
        ${metric === "forest" ? "Forest cover (ha)" : "Loss (ha)"}
      </div>`;

      for (let i = 0; i < grades.length; i++) {
        const from = grades[i];
        const to = grades[i + 1];

        div.innerHTML += `
          <div style="display:flex; align-items:center; gap:8px;">
            <span style="
              width:14px;
              height:14px;
              display:inline-block;
              border-radius:4px;
              background:${getColor(from + 1, metric)};
            "></span>
            ${from}${to ? `–${to}` : "+"}
          </div>
        `;
      }

      return div;
    };

    legend.addTo(map);
    return () => {
      legend.remove();
    };
  }, [map, metric]);

  return null;
}

function FitToData({
  data,
}: {
  data: FeatureCollection<Geometry, any>;
}) {
  const map = useMap();

  useEffect(() => {
    const layer = L.geoJSON(data);
    const bounds = layer.getBounds();

    if (bounds.isValid()) {
      map.fitBounds(bounds, { padding: [20, 20] });
    }
  }, [data, map]);

  return null;
}

const MapPreview: React.FC = () => {
  const [forestFeatures, setForestFeatures] =
    useState<FeatureCollection<Geometry, any> | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [metric, setMetric] = useState<MetricKey>("loss");
  const geoJsonRef = useRef<L.GeoJSON | null>(null);

  useEffect(() => {
    const loadGeoJSON = async () => {
      try {
        const res = await fetch("/data/kenya_forest_cover_loss_2023.geojson");
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = (await res.json()) as FeatureCollection<Geometry, any>;
        setForestFeatures(data);
      } catch (err) {
        console.error("Failed to load GeoJSON:", err);
        setError("Could not load forest data.");
      }
    };

    loadGeoJSON();
  }, []);

  const styleFeature = (feature?: Feature<Geometry, any>) => {
    const value = feature ? getMetricValue(feature, metric) : 0;

    return {
      color: "#475569",
      weight: 1,
      opacity: 0.8,
      fillColor: getColor(value, metric),
      fillOpacity: 0.75,
    };
  };

  const onEachFeature = (feature: Feature<Geometry, any>, layer: L.Layer) => {
    const props = feature.properties || {};
    const county = props.county ?? props.ADM1_NAME ?? "Unknown county";

    const forestHa = Number(props["forest_ha_2023"] ?? 0);
    const lossHa = Number(props["loss_ha_2023_2023"] ?? 0);
    const lossPct =
      forestHa > 0 ? ((lossHa / forestHa) * 100).toFixed(2) : "N/A";

    const leafletLayer = layer as L.Path;

    leafletLayer.bindPopup(`
      <div style="min-width:180px;">
        <strong>${county}</strong><br/>
        Forest 2023: ${forestHa.toLocaleString()} ha<br/>
        Loss 2023: ${lossHa.toLocaleString()} ha<br/>
        Loss rate: ${lossPct === "N/A" ? "N/A" : `${lossPct}%`}
      </div>
    `);

    leafletLayer.on({
      mouseover: () => {
        leafletLayer.setStyle({
          weight: 2,
          color: "#0f172a",
          fillOpacity: 0.95,
        });
      },
      mouseout: () => {
        if (geoJsonRef.current) {
          geoJsonRef.current.resetStyle(layer);
        }
      },
    });
  };

  return (
    <section className="rounded-2xl border border-slate-200 bg-slate-100 p-4 md:p-6 space-y-4">
      <div className="flex items-center justify-between gap-3 flex-wrap">
        <h2 className="text-lg font-semibold text-slate-900">Map preview</h2>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setMetric("loss")}
            className={`text-xs rounded-full border px-3 py-1 transition-colors ${
              metric === "loss"
                ? "border-emerald-600 bg-emerald-50 text-emerald-700"
                : "border-slate-300 text-slate-700 hover:bg-white"
            }`}
          >
            Loss (ha)
          </button>

          <button
            type="button"
            onClick={() => setMetric("forest")}
            className={`text-xs rounded-full border px-3 py-1 transition-colors ${
              metric === "forest"
                ? "border-emerald-600 bg-emerald-50 text-emerald-700"
                : "border-slate-300 text-slate-700 hover:bg-white"
            }`}
          >
            Forest cover (ha)
          </button>
        </div>
      </div>

      <div className="rounded-xl border border-emerald-200 bg-white h-72 md:h-[420px] overflow-hidden">
        {error && (
          <div className="h-full flex items-center justify-center text-sm text-rose-600">
            {error}
          </div>
        )}

        {!error && !forestFeatures && (
          <div className="h-full flex items-center justify-center text-sm text-slate-500">
            Loading forest data…
          </div>
        )}

        {!error && forestFeatures && (
          <MapContainer
            center={[0.0236, 37.9062]}
            zoom={6}
            className="h-full w-full"
            scrollWheelZoom={false}
          >
            <TileLayer
              attribution="&copy; OpenStreetMap contributors"
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />

            <FitToData data={forestFeatures} />
            <Legend metric={metric} />

            <LeafletGeoJSON
              ref={(ref) => {
                geoJsonRef.current = ref as unknown as L.GeoJSON;
              }}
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