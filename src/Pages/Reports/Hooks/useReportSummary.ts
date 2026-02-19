import { useEffect, useState } from "react";
import { ReportsApi } from "../../../apiServices/reportsApi";
import type { ReportLevel, ReportSource } from "../types";

export function useReportSummary(filters: {
  source: ReportSource;
  level: ReportLevel; //  keep this in state
  startYear: number;
  endYear: number;
}) {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    (async () => {
      try {
        setLoading(true);
        setError(null);

        const res = await ReportsApi.summary({
          source: filters.source,
          startYear: filters.startYear,
          endYear: filters.endYear,
        });

        if (!cancelled) setData(res);
      } catch (e: any) {
        if (!cancelled) setError(e?.message ?? "Failed to load summary");
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [filters.source, filters.startYear, filters.endYear]);

  return { data, loading, error };
}
