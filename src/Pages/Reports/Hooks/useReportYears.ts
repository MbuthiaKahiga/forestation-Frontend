import { useEffect, useState } from "react";
import { ReportsApi } from "../../../apiServices/reportsApi";
import type { ReportSource, YearsResponse } from "../types";

export function useReportYears(source: ReportSource) {
  const [data, setData] = useState<YearsResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    (async () => {
      try {
        setLoading(true);
        setError(null);

        const res = await ReportsApi.years(source); 
        if (!cancelled) setData(res);
      } catch (e: any) {
        if (!cancelled) setError(e?.message ?? "Failed to load years");
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [source]); 

  return { data, loading, error };
}
