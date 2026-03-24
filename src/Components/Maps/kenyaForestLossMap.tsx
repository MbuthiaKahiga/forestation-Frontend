import React, { useMemo } from "react";
import { MapContainer, TileLayer, GeoJSON } from "react-leaflet";
import type { CountyGeoJSON, ForestLossMapRow } from "../../types/geo";
import { getColor } from "./mapColor";

type Props = {
  geojson: CountyGeoJSON | null;
  rows: ForestLossMapRow[];
  mode: "ha" | "pct";
  onSelectCounty?: (county: { county_code: number; county_name: string }) => void;
};

export default function KenyaForestLossMap({
  geojson,
  rows,
  mode,
  onSelectCounty,
}: Props) {
  const byCode = useMemo(() => {
    const m = new Map<string, ForestLossMapRow>();
    rows.forEach((r) => m.set(String(r.county_code), r));
    return m;
  }, [rows]);

  const getCountyCode = (feature: any) => {
    const p = feature?.properties || {};
    return (
      p.county_code ??
      p.county_id ??
      p.COUNTY_CODE ??
      p.COUNTY_ID ??
      p.id ??
      ""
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
      "Unknown"
    );
  };

  const styleFn = (feature: any) => {
    const code = String(getCountyCode(feature));
    const row = byCode.get(code);
    const val = row ? Number(row.value || 0) : 0;

    return {
      weight: 1,
      color: "#666",
      fillOpacity: 0.75,
      fillColor: getColor(val, mode),
    };
  };

  const onEachFeature = (feature: any, layer: any) => {
    const rawCode = getCountyCode(feature);
    const code = String(rawCode);
    const name = getCountyName(feature);

    const row = byCode.get(code);
    const lossHa = row ? Number(row.loss_ha || 0).toFixed(2) : "0.00";
    const lossPct = row ? Number(row.loss_pct || 0).toFixed(2) : "0.00";
    const baselineHa = row ? Number(row.baseline_ha || 0).toFixed(2) : "0.00";
    const val = row ? Number(row.value || 0).toFixed(2) : "0.00";

    layer.bindTooltip(
      `
      <div style="min-width:180px">
        <b>${name}</b><br/>
        Code: ${code || "N/A"}<br/>
        Value: ${val} ${mode === "ha" ? "ha" : "%"}<br/>
        Loss: ${lossHa} ha<br/>
        Loss %: ${lossPct}%<br/>
        Baseline: ${baselineHa} ha
      </div>
      `,
      { sticky: true }
    );

    layer.on({
      click: () => {
        const countyCode = Number(rawCode);
        console.log("FEATURE CLICKED");
        console.log("feature.properties =", feature?.properties);
        console.log("rawCode =", rawCode);
        console.log("countyCode =", countyCode);
        console.log("name =", name);

        onSelectCounty?.({
          county_code: countyCode,
          county_name: String(name),
        });
      },
    });
  };

  return (
    <MapContainer
      style={{ height: 520, width: "100%" }}
      center={[0.2, 37.9]}
      zoom={6}
    >
      <TileLayer
        attribution="&copy; OpenStreetMap contributors"
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      {geojson && (
        <GeoJSON
          key={JSON.stringify(rows.map((r) => r.county_code))}
          data={geojson as any}
          style={styleFn as any}
          onEachFeature={onEachFeature as any}
        />
      )}
    </MapContainer>
  );
}