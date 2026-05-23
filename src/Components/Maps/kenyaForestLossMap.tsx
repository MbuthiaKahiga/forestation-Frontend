import  { useEffect, useMemo, useRef } from "react";
import { GeoJSON, MapContainer, TileLayer, useMap } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

import type { CountyGeoJSON, ForestLossMapRow } from "../../types/geo";
import { getColor } from "./mapColor";

type Props = {
  geojson: CountyGeoJSON | null;
  rows: ForestLossMapRow[];
  mode: "ha" | "pct";
  selectedCountyCode?: number | null;
  onSelectCounty?: (county: { county_code: number; county_name: string }) => void;
};

const KENYA_BOUNDS: L.LatLngBoundsExpression = [
  [-4.9, 33.9],
  [5.3, 41.95],
];

function formatNumber(value: number, digits = 2) {
  if (!Number.isFinite(value)) return "0";
  return new Intl.NumberFormat("en-US", {
    minimumFractionDigits: 0,
    maximumFractionDigits: digits,
  }).format(value);
}

function normalizePctValue(value: number) {
  if (!Number.isFinite(value)) return 0;
  return value > 0 && value <= 1 ? value * 100 : value;
}

function FitBounds({ geojson }: { geojson: CountyGeoJSON | null }) {
  const map = useMap();

  useEffect(() => {
    if (!geojson) return;

    const layer = L.geoJSON(geojson as any);
    const bounds = layer.getBounds();

    if (bounds.isValid()) {
      map.fitBounds(bounds, { padding: [8, 8] });
    }
  }, [geojson, map]);

  return null;
}

// function LegendControl({ mode }: { mode: "ha" | "pct" }) {
//   const map = useMap();

//   useEffect(() => {
//     const legend = new L.Control({ position: "bottomright" });

//     legend.onAdd = () => {
//       const div = L.DomUtil.create("div");
//       div.style.background = "white";
//       div.style.padding = "10px 12px";
//       div.style.borderRadius = "12px";
//       div.style.boxShadow = "0 2px 10px rgba(0,0,0,0.12)";
//       div.style.fontSize = "12px";
//       div.style.lineHeight = "18px";
//       div.style.minWidth = "155px";

//       const grades =
//         mode === "ha"
//           ? [0, 100, 1000, 5000, 10000, 50000]
//           : [0, 0.1, 0.5, 1, 2, 5];

//       div.innerHTML = `
//         <div style="font-weight:700; margin-bottom:8px;">
//           ${mode === "ha" ? "Loss (ha)" : "Loss (%)"}
//         </div>
//       `;

//       for (let i = 0; i < grades.length; i += 1) {
//         const from = grades[i];
//         const to = grades[i + 1];

//         div.innerHTML += `
//           <div style="display:flex; align-items:center; gap:8px; margin-bottom:4px;">
//             <span style="
//               width:14px;
//               height:14px;
//               display:inline-block;
//               border-radius:4px;
//               border:1px solid #cbd5e1;
//               background:${getColor(from + 0.0001, mode)};
//             "></span>
//             <span>
//               ${from}${to !== undefined ? ` – ${to}` : "+"}${mode === "ha" ? " ha" : "%"}
//             </span>
//           </div>
//         `;
//       }

//       return div;
//     };

//     legend.addTo(map);

//     return () => {
//       legend.remove();
//     };
//   }, [map, mode]);

//   return null;
// }

export default function KenyaForestLossMap({
  geojson,
  rows,
  mode,
  selectedCountyCode,
  onSelectCounty,
}: Props) {
  const geoJsonRef = useRef<L.GeoJSON | null>(null);

  const normalizeName = (value: unknown) =>
    String(value ?? "")
      .trim()
      .toLowerCase()
      .replace(/county/g, "")
      .replace(/[-_]/g, " ")
      .replace(/\s+/g, " ")
      .trim();

  const parseCode = (value: unknown) => {
    const n = Number(String(value ?? "").trim());
    return Number.isFinite(n) ? n : null;
  };

  const byCode = useMemo(() => {
    const map = new Map<string, ForestLossMapRow>();
    rows.forEach((row) => {
      map.set(String(row.county_code), row);
    });
    return map;
  }, [rows]);

  const getRowCountyName = (row: ForestLossMapRow) => row.county_name ?? "Unknown";

  const byName = useMemo(() => {
    const map = new Map<string, ForestLossMapRow>();
    rows.forEach((row) => {
      map.set(normalizeName(getRowCountyName(row)), row);
    });
    return map;
  }, [rows]);

  const getCountyCodeRaw = (feature: any) => {
    const p = feature?.properties || {};
    return (
      p.county_code ??
      p.county_id ??
      p.COUNTY_CODE ??
      p.COUNTY_ID ??
      p.id ??
      p.OBJECTID ??
      p.ADM1_CODE ??
      null
    );
  };

  const getCountyName = (feature: any) => {
    const p = feature?.properties || {};
    return (
      p.county_name ??
      p.county ??
      p.name ??
      p.COUNTY_NAM ??
      p.NAME ??
      p.ADM1_NAME ??
      "Unknown"
    );
  };

  const getRowForFeature = (feature: any) => {
    const rawCode = getCountyCodeRaw(feature);
    const parsedCode = parseCode(rawCode);
    const featureName = getCountyName(feature);

    if (parsedCode !== null) {
      const exactCodeMatch = byCode.get(String(parsedCode));
      if (exactCodeMatch) return exactCodeMatch;
    }

    const nameMatch = byName.get(normalizeName(featureName));
    if (nameMatch) return nameMatch;

    return null;
  };

  const matchedCount = useMemo(() => {
    if (!geojson) return 0;

    let count = 0;
    for (const feature of geojson.features || []) {
      if (getRowForFeature(feature)) count += 1;
    }
    return count;
  }, [geojson, byCode, byName]);

  const styleFn = (feature: any) => {
    const row = getRowForFeature(feature);
    const hasData = !!row;

    const rawValue = row ? Number(row.value || 0) : 0;
    const value = mode === "pct" ? normalizePctValue(rawValue) : rawValue;

    const code = row ? Number(row.county_code) : parseCode(getCountyCodeRaw(feature));
    const isSelected =
      code !== null &&
      selectedCountyCode !== null &&
      selectedCountyCode !== undefined &&
      Number(code) === Number(selectedCountyCode);

    return {
      weight: isSelected ? 3 : 1.2,
      color: isSelected ? "#0f172a" : "#64748b",
      opacity: 1,
      fillOpacity: hasData ? (isSelected ? 0.92 : 0.8) : 0.35,
      fillColor: hasData ? getColor(value, mode) : "#e5e7eb",
    };
  };

  const onEachFeature = (feature: any, layer: L.Layer) => {
    const row = getRowForFeature(feature);

    const countyCode = row
      ? Number(row.county_code)
      : parseCode(getCountyCodeRaw(feature));

    const countyName = row ? getRowCountyName(row) : getCountyName(feature);

    const rawValue = row ? Number(row.value || 0) : 0;
    const displayValue = mode === "pct" ? normalizePctValue(rawValue) : rawValue;

    const lossHa = row ? Number(row.loss_ha || 0) : 0;
    const rawLossPct = row ? Number(row.loss_pct || 0) : 0;
    const displayLossPct = normalizePctValue(rawLossPct);
    const baselineHa = row ? Number(row.baseline_ha || 0) : 0;

    const pathLayer = layer as L.Path;

    pathLayer.bindTooltip(
      `
      <div style="min-width:190px">
        <div style="font-weight:700; margin-bottom:6px;">${countyName}</div>
        <div>Code: ${countyCode ?? "N/A"}</div>
        <div>Mapped value: ${formatNumber(displayValue)} ${mode === "ha" ? "ha" : "%"}</div>
        <div>Loss: ${formatNumber(lossHa)} ha</div>
        <div>Loss %: ${formatNumber(displayLossPct)}%</div>
        <div>Baseline: ${formatNumber(baselineHa)} ha</div>
      </div>
      `,
      { sticky: true, direction: "top", opacity: 0.95 }
    );

    const handleMouseOver = () => {
      pathLayer.setStyle({
        weight: 2.5,
        color: "#111827",
        fillOpacity: 0.95,
      });

      if ((pathLayer as any).bringToFront) {
        (pathLayer as any).bringToFront();
      }
    };

    const handleMouseOut = () => {
      if (geoJsonRef.current) {
        geoJsonRef.current.resetStyle(pathLayer);
      }
    };

    const handleSelect = () => {
      if (countyCode === null || !Number.isFinite(countyCode)) return;

      onSelectCounty?.({
        county_code: countyCode,
        county_name: String(countyName),
      });
    };

    pathLayer.on({
      mouseover: handleMouseOver,
      mouseout: handleMouseOut,
      click: handleSelect,
    });

    (pathLayer as any).on("touchend", handleSelect);
  };

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3">
        <div>
          <div className="text-sm font-semibold text-slate-900">Kenya forest loss map</div>
          <div className="text-xs text-slate-500">
            Metric: {mode === "ha" ? "Loss (ha)" : "Loss (%)"} · Matched counties:{" "}
            {matchedCount} / {geojson?.features?.length ?? 0}
          </div>
        </div>

        {selectedCountyCode ? (
          <div className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-700">
            Selected county code: {selectedCountyCode}
          </div>
        ) : null}
      </div>

      <MapContainer
        style={{ height: 520, width: "100%" }}
        bounds={KENYA_BOUNDS}
        boundsOptions={{ padding: [6, 6] }}
        maxBounds={KENYA_BOUNDS}
        maxBoundsViscosity={1.0}
        minZoom={6}
        maxZoom={11}
        scrollWheelZoom={false}
      >
        <TileLayer
          attribution="&copy; OpenStreetMap contributors"
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        <FitBounds geojson={geojson} />
        {/* <LegendControl mode={mode} /> */}

        {geojson && (
          <GeoJSON
            ref={(ref) => {
              geoJsonRef.current = ref as unknown as L.GeoJSON;
            }}
            data={geojson as any}
            style={styleFn as any}
            onEachFeature={onEachFeature as any}
          />
        )}
      </MapContainer>
    </div>
  );
}