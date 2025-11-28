import React, { useEffect, useMemo, useState } from "react";
import type { Feature, FeatureCollection, Geometry } from "geojson";

type ForestFeatureProps = {
  county?: string;
  ADM1_NAME?: string;
  ADM2_NAME?: string;
  forest_ha_2023?: number | string;
  loss_ha_2023_2023?: number | string;
  [key: string]: any;
};

type ForestFeature = Feature<Geometry, ForestFeatureProps>;

const toNumber = (value: number | string | undefined): number =>
  value === undefined || value === null || value === "" ? 0 : Number(value);

// Simple formatter
const formatNumber = (value: number, decimals = 0): string =>
  value.toLocaleString("en-KE", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });

// Static “focus regions” – these are conceptual complexes, not directly from the GeoJSON
const FOCUS_REGIONS = [
  {
    id: "mau",
    name: "Mau Forest Complex",
    regionTag: "Rift Valley",
    description:
      "Kenya’s largest closed-canopy forest system, critical for river basins feeding Lake Victoria and the Rift Valley.",
    forestHa: 0, // placeholder for now
    lossHa: 0, // placeholder for now
    status: "Prototype figures – GEE linkage pending.",
  },
  {
    id: "aberdare",
    name: "Aberdare Range",
    regionTag: "Central Kenya",
    description:
      "High-altitude montane forests supplying water to Nairobi and central Kenya, important for biodiversity and tourism.",
    forestHa: 0,
    lossHa: 0,
    status: "Prototype figures – GEE linkage pending.",
  },
  {
    id: "mt-kenya",
    name: "Mount Kenya Forest",
    regionTag: "Mt Kenya region",
    description:
      "UNESCO World Heritage site with extensive montane and bamboo forests, key for hydropower and irrigation.",
    forestHa: 0,
    lossHa: 0,
    status: "Prototype figures – GEE linkage pending.",
  },
  {
    id: "kakamega",
    name: "Kakamega Forest",
    regionTag: "Western Kenya",
    description:
      "Kenya’s only remnant tropical rainforest, rich in endemic species and an important biodiversity hotspot.",
    forestHa: 0,
    lossHa: 0,
    status: "Prototype figures – GEE linkage pending.",
  },
];

const ReportsPage: React.FC = () => {
  const [data, setData] =
    useState<FeatureCollection<Geometry, ForestFeatureProps> | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [showAllRows, setShowAllRows] = useState(false);

  // Load the same GeoJSON we use for the map (even if values are still prototype)
  useEffect(() => {
    const loadGeoJSON = async () => {
      try {
        const res = await fetch("/data/kenya_forest_cover_loss_2023.geojson");
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const json =
          (await res.json()) as FeatureCollection<Geometry, ForestFeatureProps>;
        setData(json);
      } catch (err) {
        console.error("Failed to load forest reports data:", err);
        setError("Could not load forest reports data.");
      } finally {
        setLoading(false);
      }
    };

    loadGeoJSON();
  }, []);

  //  National stats + detailed rows (prototype)
  const { totalForestHa, totalLossHa, countyRows } = useMemo(() => {
    if (!data) {
      return {
        totalForestHa: 0,
        totalLossHa: 0,
        countyRows: [] as {
          county: string;
          forestHa: number;
          lossHa: number;
          lossPctForest: number;
        }[],
      };
    }

    let forestSum = 0;
    let lossSum = 0;

    const rows = (data.features as ForestFeature[]).map((feat) => {
      const props = feat.properties || {};

      // Prefer ADM2_NAME (district/sub-county), then county/province
      const countyName =
        (props.ADM2_NAME as string) ??
        (props.county as string) ??
        (props.ADM1_NAME as string) ??
        "Unknown";

      const forestHa = toNumber(props.forest_ha_2023);
      const lossHa = toNumber(props.loss_ha_2023_2023);
      const lossPctForest = forestHa > 0 ? (lossHa / forestHa) * 100 : 0;

      forestSum += forestHa;
      lossSum += lossHa;

      return {
        county: countyName,
        forestHa,
        lossHa,
        lossPctForest,
      };
    });

    // Sort by loss descending
    rows.sort((a, b) => b.lossHa - a.lossHa);

    return {
      totalForestHa: forestSum,
      totalLossHa: lossSum,
      countyRows: rows,
    };
  }, [data]);

  // Rows to display in the table (minimal by default)
  const visibleRows = showAllRows ? countyRows : countyRows.slice(0, 10);

  // CSV download of the full detailed prototype report
  const handleDownloadCsv = () => {
    if (!countyRows.length) return;

    const header = [
      "region_or_county",
      "forest_ha_2023",
      "loss_ha_2023",
      "loss_pct_of_forest",
    ];

    const rows = countyRows.map((row) => [
      row.county,
      row.forestHa.toFixed(2),
      row.lossHa.toFixed(2),
      row.lossPctForest.toFixed(2),
    ]);

    const csvContent = [header, ...rows]
      .map((r) =>
        r
          .map((field) => {
            const v = String(field ?? "");
            const escaped = v.replace(/"/g, '""');
            return `"${escaped}"`;
          })
          .join(",")
      )
      .join("\n");

    const blob = new Blob([csvContent], {
      type: "text/csv;charset=utf-8;",
    });
    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = url;
    link.setAttribute(
      "download",
      "forestwatch_forest_loss_2023_full_report.csv"
    );
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <main className="min-h-screen bg-slate-50 text-slate-800 pt-20">
      <div className="mx-auto max-w-7xl px-4 py-8 space-y-8">
        {/* Page header */}
        <section className="space-y-2">
          <p className="inline-flex items-center rounded-full bg-emerald-50 border border-emerald-200 px-3 py-1 text-xs font-medium text-emerald-700">
            ForestWatch · Prototype reports · 2023
          </p>
          <h1 className="text-2xl md:text-3xl font-semibold tracking-tight text-slate-900">
            Forest cover &amp; loss summaries for key Kenyan forest complexes
          </h1>
          <p className="text-sm text-slate-600 max-w-3xl">
            This prototype report focuses on major forest blocks such as Mau,
            Aberdare, Mount Kenya and Kakamega Forest. In the full system, these
            summaries will be backed by live Google Earth Engine analysis with
            options to view detailed, county-level and time-series statistics.
          </p>
        </section>

        {/* High-level forest complexes summary (Mau, Aberdare, Mt Kenya, Kakamega) */}
        <section className="space-y-3">
          <div className="flex items-center justify-between gap-2">
            <div>
              <h2 className="text-lg font-semibold text-slate-900">
                Key forest complexes (summary view)
              </h2>
              <p className="text-xs text-slate-500 max-w-2xl">
                These summaries highlight strategic forest landscapes. Values
                shown are placeholders while the GEE pipeline and validation are
                being finalised.
              </p>
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {FOCUS_REGIONS.map((r) => (
              <article
                key={r.id}
                className="rounded-2xl border border-slate-200 bg-white p-4 space-y-2"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-xs uppercase tracking-wide text-slate-500">
                      {r.regionTag}
                    </p>
                    <h3 className="text-sm md:text-base font-semibold text-slate-900">
                      {r.name}
                    </h3>
                  </div>
                  <span className="inline-flex items-center rounded-full bg-emerald-50 border border-emerald-200 px-2 py-0.5 text-[10px] font-medium text-emerald-700">
                    Prototype
                  </span>
                </div>

                <p className="text-xs text-slate-600">{r.description}</p>

                <div className="flex flex-wrap gap-4 text-xs pt-1">
                  <div>
                    <p className="text-[11px] text-slate-500">
                      Estimated forest area (ha)
                    </p>
                    <p className="text-sm font-semibold text-slate-800">
                      {formatNumber(r.forestHa, 0)}
                    </p>
                  </div>
                  <div>
                    <p className="text-[11px] text-slate-500">
                      Estimated loss 2023 (ha)
                    </p>
                    <p className="text-sm font-semibold text-rose-600">
                      {formatNumber(r.lossHa, 0)}
                    </p>
                  </div>
                </div>

                <p className="text-[11px] text-slate-500 pt-1">{r.status}</p>
              </article>
            ))}
          </div>
        </section>

        {/* Quick national prototype summary */}
        <section className="grid gap-4 md:grid-cols-3">
          <div className="rounded-2xl border border-slate-200 bg-white p-4 space-y-1">
            <p className="text-xs font-medium text-slate-500 uppercase tracking-wide">
              Prototype forest area (2023)
            </p>
            <p className="text-2xl font-semibold text-emerald-700">
              {formatNumber(totalForestHa / 1000, 1)}k{" "}
              <span className="text-sm font-normal text-slate-500">ha</span>
            </p>
            <p className="text-[11px] text-slate-500">
              Aggregate forest area from the current prototype dataset.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-4 space-y-1">
            <p className="text-xs font-medium text-slate-500 uppercase tracking-wide">
              Prototype forest loss (2023)
            </p>
            <p className="text-2xl font-semibold text-rose-600">
              {formatNumber(totalLossHa, 0)}{" "}
              <span className="text-sm font-normal text-slate-500">ha</span>
            </p>
            <p className="text-[11px] text-slate-500">
              Total forest loss detected in the prototype analysis for 2023.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-4 space-y-1">
            <p className="text-xs font-medium text-slate-500 uppercase tracking-wide">
              Regions in detailed report
            </p>
            <p className="text-2xl font-semibold text-slate-900">
              {countyRows.length || 0}
            </p>
            <p className="text-[11px] text-slate-500">
              Each row in the full prototype report below corresponds to an
              administrative unit.
            </p>
          </div>
        </section>

        {/* Full prototype report table + download */}
        <section
          id="full-report"
          className="rounded-2xl border border-slate-200 bg-white p-4 md:p-6 space-y-4"
        >
          <div className="flex items-center justify-between gap-2">
            <div>
              <h2 className="text-lg font-semibold text-slate-900">
                Full prototype forest loss report (administrative units)
              </h2>
              <p className="text-xs text-slate-500 max-w-2xl">
                This table shows the raw prototype statistics summarised by
                administrative units from the current GeoJSON export. In the
                final system, this view will support filtering by year, forest
                complex and county.
              </p>

              {!loading && !error && countyRows.length > 0 && (
                <p className="text-[11px] text-slate-400 mt-1">
                  Showing {showAllRows ? "all" : visibleRows.length} of{" "}
                  {countyRows.length} administrative units.
                </p>
              )}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setShowAllRows((prev) => !prev)}
                className="text-xs rounded-full border border-slate-300 px-3 py-1 text-slate-700 hover:bg-slate-50 hover:border-slate-400 transition-colors"
              >
                {showAllRows ? "Show less" : "Read more"}
              </button>

              <button
                type="button"
                onClick={handleDownloadCsv}
                className="text-xs rounded-full border border-slate-300 px-3 py-1 text-slate-700 hover:bg-emerald-50 hover:border-emerald-300 hover:text-emerald-700 transition-colors"
              >
                Download full CSV
              </button>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="min-w-full text-left text-xs md:text-sm">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 text-[11px] uppercase tracking-wide text-slate-500">
                  <th className="py-2 pr-4">Region / Administrative unit</th>
                  <th className="py-2 pr-4 text-right">Forest area (ha)</th>
                  <th className="py-2 pr-4 text-right">Loss (ha, 2023)</th>
                  <th className="py-2 pr-4 text-right">Loss % of forest</th>
                </tr>
              </thead>

              <tbody>
                {loading && (
                  <tr>
                    <td colSpan={4} className="py-6 text-center text-xs text-slate-500">
                      Loading prototype statistics…
                    </td>
                  </tr>
                )}

                {error && !loading && (
                  <tr>
                    <td colSpan={4} className="py-6 text-center text-xs text-red-500">
                      {error}
                    </td>
                  </tr>
                )}

                {!loading &&
                  !error &&
                  visibleRows.map((row) => (
                    <tr
                      key={row.county}
                      className="border-b border-slate-100 last:border-0 hover:bg-slate-50/80"
                    >
                      <td className="py-2 pr-4 whitespace-nowrap text-[13px] font-medium text-slate-900">
                        {row.county}
                      </td>
                      <td className="py-2 pr-4 text-right text-[13px] text-slate-700">
                        {formatNumber(row.forestHa, 0)}
                      </td>
                      <td className="py-2 pr-4 text-right text-[13px] text-rose-600">
                        {formatNumber(row.lossHa, 0)}
                      </td>
                      <td className="py-2 pr-4 text-right text-[13px] text-slate-700">
                        {formatNumber(row.lossPctForest, 2)}%
                      </td>
                    </tr>
                  ))}

                {!loading && !error && !countyRows.length && (
                  <tr>
                    <td colSpan={4} className="py-6 text-center text-xs text-slate-500">
                      No data available in the current prototype dataset.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

            {/* ------- Read more link (ONLY if not expanded) ------- */}
            {!showAllRows && countyRows.length > 10 && (
              <p
                onClick={() => setShowAllRows(true)}
                className="text-xs text-emerald-700 cursor-pointer mt-2 hover:underline"
              >
                Read more…
              </p>
            )}

            {/* ------- Show less link (ONLY when expanded) ------- */}
            {showAllRows && countyRows.length > 10 && (
              <p
                onClick={() => setShowAllRows(false)}
                className="text-xs text-emerald-700 cursor-pointer mt-2 hover:underline"
              >
                Show less
              </p>
            )}



          <p className="text-[11px] text-slate-500">
            Note: Figures on this page are placeholders derived from a
            prototype GeoJSON export. Once the Google Earth Engine processing
            pipeline, forest baselines and county boundaries are finalised, this
            report will display validated statistics for 47 counties and key
            forest complexes across multiple years.
          </p>
        </section>
      </div>
    </main>
  );
};

export default ReportsPage;
