import React, { useMemo, useState, useEffect } from "react";
import { useOfficialLossSeries } from "../Hook/useOfficialLossSeries";

const OfficialLossDashboard: React.FC = () => {
  const {
    loading,
    error,
    series,
    getYearRows,
    downloadYearCsv,
    downloadSeriesCsv,
  } = useOfficialLossSeries();

  const years = useMemo(() => series.map((s) => s.year), [series]);

  const [year, setYear] = useState<number>(2023);

  useEffect(() => {
    if (!years.length) return;
    if (!years.includes(year)) {
      setYear(years[years.length - 1]); 
    }
  }, [years, year]);

  
  const sourceForYear = year <= 2014 ? "Hansen (2001–2014)" : "Sentinel (2015–present)";

  const yearRows = getYearRows(year);

  const totalLossThisYear = useMemo(
    () => yearRows.reduce((sum, r) => sum + r.lossHa, 0),
    [yearRows]
  );

  const top5 = useMemo(() => yearRows.slice(0, 5), [yearRows]);

  return (
    <main className="min-h-screen bg-slate-50 pt-24">
      <div className="mx-auto max-w-7xl px-4 py-8 space-y-6">
        <header className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-2xl md:text-3xl font-semibold text-slate-900">
                Forest Loss Dashboard (Official Series)
                
              </h1>

              <span className="inline-flex items-center rounded-full px-2 py-0.5 text-[11px] font-medium border border-slate-200 bg-white text-slate-700">
                Source: {sourceForYear}
              </span>
            </div>

            <p className="text-sm text-slate-600 max-w-2xl">
              This dashboard uses a single continuous “official” series:
              <b> Hansen</b> for <b>2001–2014</b> and <b>Sentinel</b> for{" "}
              <b>2015–present</b>. Download county statistics or the full time
              series as CSV.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <select
              className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm"
              value={year}
              onChange={(e) => setYear(Number(e.target.value))}
              disabled={loading || !!error || years.length === 0}
            >
              {years.map((y) => (
                <option key={y} value={y}>
                  {y}
                </option>
              ))}
            </select>

            <button
              onClick={() => downloadYearCsv(year)}
              className="rounded-xl bg-slate-900 text-white px-4 py-2 text-sm hover:bg-slate-800 disabled:opacity-50 disabled:cursor-not-allowed"
              disabled={loading || !!error}
            >
              Download Year Report (CSV)
            </button>

            <button
              onClick={() => downloadSeriesCsv()}
              className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm hover:bg-slate-100 disabled:opacity-50 disabled:cursor-not-allowed"
              disabled={loading || !!error}
            >
              Download Full Series (CSV)
            </button>
          </div>
        </header>

        {loading && <p className="text-sm text-slate-500">Loading datasets…</p>}
        {error && <p className="text-sm text-red-600">{error}</p>}

        {!loading && !error && (
          <>
            {/* KPI cards */}
            <section className="grid gap-4 md:grid-cols-3">
              <div className="rounded-2xl border border-slate-200 bg-white p-4">
                <p className="text-xs text-slate-500">Selected Year</p>
                <p className="mt-1 text-2xl font-semibold text-slate-900">{year}</p>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-4">
                <p className="text-xs text-slate-500">Total Loss (ha)</p>
                <p className="mt-1 text-2xl font-semibold text-slate-900">
                  {totalLossThisYear.toLocaleString(undefined, {
                    maximumFractionDigits: 0,
                  })}
                </p>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-4">
                <p className="text-xs text-slate-500">Top County (Loss ha)</p>
                <p className="mt-1 text-sm font-semibold text-slate-900">
                  {top5[0]?.county ?? "—"}
                </p>
                <p className="text-xs text-slate-500">
                  {top5[0]?.lossHa
                    ? top5[0].lossHa.toLocaleString(undefined, {
                        maximumFractionDigits: 0,
                      })
                    : "—"}
                </p>
              </div>
            </section>

            {/* Table */}
            <section className="rounded-2xl border border-slate-200 bg-white overflow-hidden">
              <div className="px-4 py-3 border-b border-slate-200 flex items-center justify-between">
                <h2 className="text-sm font-semibold text-slate-900">
                  Regional Loss Statistics ({year})
                </h2>
                <p className="text-xs text-slate-500">
                  Sorted by loss (ha), highest first
                </p>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead className="bg-slate-50 text-slate-600">
                    <tr>
                      <th className="text-left font-medium px-4 py-3">#</th>
                      <th className="text-left font-medium px-4 py-3">Region</th>
                      <th className="text-right font-medium px-4 py-3">Loss (ha)</th>
                    </tr>
                  </thead>
                  <tbody>
                    {yearRows.map((r, idx) => (
                      <tr key={`${r.county}-${year}`} className="border-t border-slate-100">
                        <td className="px-4 py-3 text-slate-500">{idx + 1}</td>
                        <td className="px-4 py-3 text-slate-900">{r.county}</td>
                        <td className="px-4 py-3 text-right text-slate-900 font-semibold">
                          {r.lossHa.toLocaleString(undefined, {
                            maximumFractionDigits: 0,
                          })}
                        </td>
                      </tr>
                    ))}

                    {yearRows.length === 0 && (
                      <tr>
                        <td className="px-4 py-6 text-center text-slate-500" colSpan={3}>
                          No county data available for {year}.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </section>

            {/* Transparency note */}
            <section className="rounded-2xl border border-slate-200 bg-white p-4">
              <p className="text-xs text-slate-600 leading-relaxed">
                <span className="font-semibold text-slate-900">Note:</span>{" "}
                This “official series” switches sources in 2015. Differences in
                spatial resolution and methodology between Hansen (30m, 2001–2014)
                and Sentinel (10m, 2015–present) may affect comparability across the transition year.
              </p>
            </section>
          </>
        )}
      </div>
    </main>
  );
};

export default OfficialLossDashboard;
