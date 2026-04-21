import { useEffect, useState } from "react";
import { ReportsApi } from "../../../apiServices/reportsApi";
import type {
  ReportAccuracyResponse,
  ReportLevel,
  ReportSource,
} from "../types";

interface UseReportAccuracyParams {
  source: ReportSource;
  level: ReportLevel;
  startYear: number;
  endYear: number;
}

interface UseReportAccuracyResult {
  data: ReportAccuracyResponse | null;
  loading: boolean;
  error: string | null;
}

export function useReportAccuracy({
  source,
  level,
  startYear,
  endYear,
}: UseReportAccuracyParams): UseReportAccuracyResult {
  const [data, setData] = useState<ReportAccuracyResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;

    async function run() {
      try {
        setLoading(true);
        setError(null);

        const res = await ReportsApi.accuracy({
          source,
          level,
          startYear,
          endYear,
        });

        if (!active) return;
        setData(res);
      } catch (err: any) {
        if (!active) return;
        setError(err?.message || "Failed to load report accuracy metrics.");
        setData(null);
      } finally {
        if (active) setLoading(false);
      }
    }

    run();

    return () => {
      active = false;
    };
  }, [source, level, startYear, endYear]);

  return { data, loading, error };
}