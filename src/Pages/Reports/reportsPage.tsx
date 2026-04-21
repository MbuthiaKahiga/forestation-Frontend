import { useEffect, useMemo, useState } from "react";
import ReportFilters from "./Components/reportFilters";
import ReportKpis from "./Components/reportKpis";
import ReportTable from "./Components/reportTable";
import ReportDownloads from "./Components/reportDownloads";
import ReportAccuracy from "./Components/reportAccuracy";
import { useReportYears } from "./Hooks/useReportYears";
import { useReportSummary } from "./Hooks/useReportSummary";
import { useReportBreakdown } from "./Hooks/useReportBreakdown";
import { useReportAccuracy } from "./Hooks/useReportAccuracy";
import type { ReportLevel, ReportSource } from "./types";

import toast from "react-hot-toast";
import { enforceSourceRules } from "./Utils/enforceSourceRules";



export default function ReportsPage() {
  const [draft, setDraft] = useState<{
    source: ReportSource;
    level: ReportLevel;
    startYear: number;
    endYear: number;
  }>({
    source: "SENTINEL",
    level: "REGION",
    startYear: 2020,
    endYear: 2023,
  });

  const [applied, setApplied] = useState(draft);

  const yearsQuery = useReportYears(draft.source);

  const years = useMemo(() => {
    const list = yearsQuery.data?.years ?? [];
    return [...list].sort((a, b) => a - b);
  }, [yearsQuery.data]);

  useEffect(() => {
    if (!years.length) return;

    const min = years[0];
    const max = years[years.length - 1];

    setDraft((p) => ({
      ...p,
      startYear: Math.max(p.startYear, min),
      endYear: Math.min(p.endYear, max),
    }));

    setApplied((p) => ({
      ...p,
      startYear: Math.max(p.startYear, min),
      endYear: Math.min(p.endYear, max),
    }));
  }, [years]);

  const summary = useReportSummary(applied);

  const breakdown = useReportBreakdown({
    source: applied.source,
    level: applied.level,
    year: applied.endYear,
  });

  const accuracy = useReportAccuracy({
    source: applied.source,
    level: applied.level,
    startYear: applied.startYear,
    endYear: applied.endYear,
  });

  const downloadParams =
    applied.startYear === applied.endYear
      ? { source: applied.source, level: applied.level, year: applied.endYear }
      : {
          source: applied.source,
          level: applied.level,
          startYear: applied.startYear,
          endYear: applied.endYear,
        };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-700 flex flex-col pt-20">
      <main className="flex-1">
        <div className="mx-auto max-w-7xl px-4 py-10 space-y-6">
          <div>
            <h1 className="text-3xl font-bold text-slate-900">Reports</h1>
            <p className="text-slate-600 mt-1">
              Generate deforestation summaries, breakdowns, and model accuracy insights by year range.
            </p>
          </div>

          <ReportFilters
            years={years.length ? years : [2020, 2021, 2022, 2023]}
            source={draft.source}
            level={draft.level}
            fromYear={draft.startYear}
            toYear={draft.endYear}
            onChange={(next) =>
              setDraft((p) => ({
                ...p,
                ...(next.fromYear !== undefined ? { startYear: next.fromYear } : {}),
                ...(next.toYear !== undefined ? { endYear: next.toYear } : {}),
                ...(next.source ? { source: next.source } : {}),
                ...(next.level ? { level: next.level } : {}),
              }))
            }
            onApply={() => {
              try {
                enforceSourceRules(draft.source, draft.startYear, draft.endYear);
                setApplied(draft);
              } catch (err: any) {
                toast.error(err.message);
              }
            }}
          />

          <ReportKpis totalLossHa={summary.data?.total_loss_ha} />

          {summary.error && (
            <div className="bg-white border border-rose-200 rounded-2xl p-4 text-rose-700">
              {summary.error}
            </div>
          )}

          

          <ReportDownloads
            disabled={summary.loading || breakdown.loading || accuracy.loading}
            params={downloadParams as any}
          />

          {breakdown.error ? (
            <div className="bg-white border border-rose-200 rounded-2xl p-4 text-rose-700">
              {breakdown.error}
            </div>
          ) : (
            <ReportTable rows={breakdown.data?.rows ?? []} />
          )}

          <ReportAccuracy
            data={accuracy.data}
            loading={accuracy.loading}
            error={accuracy.error}
          />
        </div>
      </main>
    </div>
  );
}