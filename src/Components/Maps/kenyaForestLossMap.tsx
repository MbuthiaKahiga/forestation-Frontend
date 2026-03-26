import React, { useMemo } from "react";
import { MapContainer, TileLayer, GeoJSON } from "react-leaflet";
import type { CountyGeoJSON, ForestLossMapRow } from "../../types/geo";
import { getColor } from "./mapColor";

type Props = {
  geojson: CountyGeoJSON | null;
  rows: ForestLossMapRow[];
  mode: "ha" | "pct";
  selectedCountyCode?: number | null;
  onSelectCounty?: (county: { county_code: number; county_name: string }) => void;
};

export default function KenyaForestLossMap({
  geojson,
  rows,
  mode,
  selectedCountyCode,
  onSelectCounty,
}: Props) {
  const normalizeName = (value: any) =>
    String(value ?? "")
      .trim()
      .toLowerCase();

  const parseCode = (value: any) => {
    const n = Number(String(value ?? "").trim());
    return Number.isFinite(n) ? n : null;
  };

  const byCode = useMemo(() => {
    const m = new Map<string, ForestLossMapRow>();
    rows.forEach((r) => m.set(String(r.county_code), r));
    return m;
  }, [rows]);

  const getRowCountyName = (row: ForestLossMapRow) =>
  row.county_name ?? row.county_name ?? "Unknown";

  const byName = useMemo(() => {
    const m = new Map<string, ForestLossMapRow>();
    rows.forEach((r) => m.set(normalizeName(getRowCountyName(r)), r));
    return m;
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
    const code = parseCode(rawCode);
    const name = getCountyName(feature);

    if (code !== null) {
      const rowByCode = byCode.get(String(code));
      if (rowByCode) return rowByCode;
    }

    const rowByName = byName.get(normalizeName(name));
    if (rowByName) return rowByName;

    return null;
  };

  const styleFn = (feature: any) => {
    const row = getRowForFeature(feature);
    const val = row ? Number(row.value || 0) : 0;

    const code = row ? Number(row.county_code) : parseCode(getCountyCodeRaw(feature));
    const isSelected =
      code !== null &&
      selectedCountyCode !== null &&
      Number(code) === Number(selectedCountyCode);

    return {
      weight: isSelected ? 3 : 1,
      color: isSelected ? "#111" : "#666",
      fillOpacity: 0.75,
      fillColor: getColor(val, mode),
    };
  };

  const onEachFeature = (feature: any, layer: any) => {
    const row = getRowForFeature(feature);

    const countyCode = row
      ? Number(row.county_code)
      : parseCode(getCountyCodeRaw(feature));

    const countyName = row ? row.county_name : getCountyName(feature);

    const lossHa = row ? Number(row.loss_ha || 0).toFixed(2) : "0.00";
    const lossPct = row ? Number(row.loss_pct || 0).toFixed(2) : "0.00";
    const baselineHa = row ? Number(row.baseline_ha || 0).toFixed(2) : "0.00";
    const val = row ? Number(row.value || 0).toFixed(2) : "0.00";

    layer.bindTooltip(
      `
      <div style="min-width:180px">
        <b>${countyName}</b><br/>
        Code: ${countyCode ?? "N/A"}<br/>
        Value: ${val} ${mode === "ha" ? "ha" : "%"}<br/>
        Loss: ${lossHa} ha<br/>
        Loss %: ${lossPct}%<br/>
        Baseline: ${baselineHa} ha
      </div>
      `,
      { sticky: true }
    );

    const handleSelect = () => {
      console.log("FEATURE CLICKED");
      console.log("feature.properties =", feature?.properties);
      console.log("resolved countyCode =", countyCode);
      console.log("resolved countyName =", countyName);

      if (countyCode === null || !Number.isFinite(countyCode)) {
        console.warn("County code could not be resolved");
        return;
      }

      onSelectCounty?.({
        county_code: countyCode,
        county_name: String(countyName),
      });
    };

    layer.on({
      click: handleSelect,
      touchend: handleSelect,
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
          data={geojson as any}
          style={styleFn as any}
          onEachFeature={onEachFeature as any}
        />
      )}
    </MapContainer>
  );
}