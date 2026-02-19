import { useEffect, useState } from "react";
import { ReportsApi } from "../../../apiServices/reportsApi";
import type { ReportLevel, ReportSource, BreakdownResponse } from "../types";

export function useReportBreakdown(filters: {
  source: ReportSource;
  level: ReportLevel;
  year: number;
}) {
  const [data, setData] = useState<BreakdownResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    (async () => {
      try {
        setLoading(true);
        setError(null);

        const res: unknown = await ReportsApi.breakdown({
          source: filters.source,
          level: filters.level,
          year: filters.year,
        });

        const anyRes = res as any;

        const rawRows: any[] =
          Array.isArray(anyRes?.rows) ? anyRes.rows
          : Array.isArray(anyRes?.data?.rows) ? anyRes.data.rows
          : Array.isArray(anyRes?.breakdown?.rows) ? anyRes.breakdown.rows
          : [];

        const normalized = rawRows.map((r: any) => {
          if (filters.level === "COUNTY") {
            return {
              id: String(r.county_id ?? r.id ?? ""),
              label: String(r.county_name ?? r.name ?? r.county ?? r.id ?? "—"),
              loss_ha: Number(r.loss_ha ?? 0),
            };
          }

          // REGION
          return {
            id: String(r.region_id ?? r.id ?? ""),
            label: String(r.region_name ?? r.name ?? r.region ?? r.id ?? "—"),
            loss_ha: Number(r.loss_ha ?? 0),
          };
        });

        if (!cancelled) setData({ rows: normalized });
      } catch (e: any) {
        if (!cancelled) setError(e?.message ?? "Failed to load breakdown");
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [filters.source, filters.level, filters.year]);

  return { data, loading, error };
}
