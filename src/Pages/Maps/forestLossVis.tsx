import React, { useEffect, useState } from "react";
import type { CountyGeoJSON } from "../../types/geo";
import KenyaForestLossMap from "../../Components/Maps/kenyaForestLossMap";
import LossTimeseriesChart from "../../Components/Charts/lossTimeseriesChart";
import TopCountiesBar from "../../Components/Charts/topCountiesBar";
import AreaLossPeriodSection from "../../Components/Charts/areaLossPeriodSection";
import { useForestLossVis } from "../../Hook/useForestLossVis";

export default function ForestLossVis() {
  const [geojson, setGeojson] = useState<CountyGeoJSON | null>(null);

  const [threshold, setThreshold] = useState(30);
  const [startYear, setStartYear] = useState(2001);
  const [endYear, setEndYear] = useState(2024);
  const [mode, setMode] = useState<"ha" | "pct">("pct");

  const [selectedCounty, setSelectedCounty] = useState<{ county_code: number; county_name: string } | null>(null);

  const { loading, error, mapRows, nationalSeries, countySeries, topRows, summary } = useForestLossVis({
    threshold,
    startYear,
    endYear,
    mode,
    source: "HANSEN",
    selectedCountyCode: selectedCounty?.county_code ?? null,
  });

  useEffect(() => {
    fetch("/data/kenya_counties.geojson")
      .then((r) => r.json())
      .then((j) => {
        setGeojson(j);
        console.log("First county properties:", j?.features?.[0]?.properties);
      })
      .catch(console.error);
  }, []);

  useEffect(() => {
    console.log("selectedCounty", selectedCounty);
  }, [selectedCounty]);

  return (
    <div style={{ padding: 16, display: "grid", gap: 16, maxWidth: "100%", overflowX: "hidden" }}>
      <h2>Forest Loss Visualisation (Hansen)</h2>

      {/* Filters */}
      <div style={{ display: "flex", gap: 12, flexWrap: "wrap", alignItems: "center" }}>
        <label>
          Threshold:
          <select value={threshold} onChange={(e) => setThreshold(Number(e.target.value))}>
            <option value={10}>10%</option>
            <option value={30}>30%</option>
            <option value={50}>50%</option>
          </select>
        </label>

        <label>
          Start Year:
          <input type="number" value={startYear} onChange={(e) => setStartYear(Number(e.target.value))} />
        </label>

        <label>
          End Year:
          <input type="number" value={endYear} onChange={(e) => setEndYear(Number(e.target.value))} />
        </label>

        <label>
          Mode:
          <select value={mode} onChange={(e) => setMode(e.target.value as "ha" | "pct")}>
            <option value="pct">Loss %</option>
            <option value="ha">Loss ha</option>
          </select>
        </label>

        <div style={{ marginLeft: "auto" }}>
          {summary && (
            <>
              <b>Total loss:</b>{" "}
              {Number(summary.total_loss_ha || 0).toFixed(2)} ha (
              {Number(summary.total_loss_pct || 0).toFixed(2)}%)
            </>
          )}
        </div>
      </div>

      {loading && <div>Loading...</div>}
      {error && <div style={{ color: "crimson" }}>{error}</div>}

      {/* Map */}
      <KenyaForestLossMap
        geojson={geojson}
        rows={mapRows}
        mode={mode}
        selectedCountyCode={selectedCounty?.county_code ?? null}
        onSelectCounty={setSelectedCounty}
      />

      {/* Charts */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
        <div style={{ border: "1px solid #ddd", borderRadius: 8, padding: 12, height: 350 }}>
          <h3>National Timeseries ({mode === "ha" ? "Loss ha" : "Loss %"})</h3>
          <LossTimeseriesChart data={nationalSeries} mode={mode} />
        </div>

        <div style={{ border: "1px solid #ddd", borderRadius: 8, padding: 12 }}>
          <h3>Top 10 Counties ({mode === "ha" ? "Loss ha" : "Loss %"})</h3>
          <TopCountiesBar rows={topRows} mode={mode} />
        </div>
      </div>

      {/* New section below charts */}
      <AreaLossPeriodSection
        threshold={threshold}
        mode={mode}
        minYear={2001}
        maxYear={2024}
      />

      {/* <div style={{ border: "1px solid #ddd", borderRadius: 8, padding: 12 }}>
        <h3>
          County Timeseries:{" "}
          {selectedCounty?.county_name ? selectedCounty.county_name : "Click a county on the map"}
        </h3>
        <LossTimeseriesChart data={countySeries} mode={mode} />
      </div> */}
    </div>
  );
}