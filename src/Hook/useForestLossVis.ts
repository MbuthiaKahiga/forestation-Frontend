import { useEffect, useState } from "react";
import { forestLossVisApi } from "../apiServices/forestLossVisApi";
import type { ForestLossMapRow, LossSeriesRow } from "../types/geo";

export function useForestLossVis(filters: {
  threshold: number;
  startYear: number;
  endYear: number;
  mode: "ha" | "pct";
  source?: string;
  selectedCountyCode?: number | null;
}) {
  const source = (filters.source || "HANSEN").toUpperCase();

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [mapRows, setMapRows] = useState<ForestLossMapRow[]>([]);
  const [nationalSeries, setNationalSeries] = useState<LossSeriesRow[]>([]);
  const [countySeries, setCountySeries] = useState<LossSeriesRow[]>([]);
  const [topRows, setTopRows] = useState<any[]>([]);
  const [summary, setSummary] = useState<any | null>(null);

  useEffect(() => {
    let alive = true;
    (async () => {
      try {
        setLoading(true);
        setError(null);

        const [mapRes, sumRes, topRes, natRes] = await Promise.all([
          forestLossVisApi.map({
            source,
            threshold: filters.threshold,
            startYear: filters.startYear,
            endYear: filters.endYear,
            mode: filters.mode,
          }),
          forestLossVisApi.summary({
            source,
            threshold: filters.threshold,
            startYear: filters.startYear,
            endYear: filters.endYear,
          }),
          forestLossVisApi.top({
            source,
            threshold: filters.threshold,
            startYear: filters.startYear,
            endYear: filters.endYear,
            limit: 10,
            mode: filters.mode,
          }),
          forestLossVisApi.timeseries({
            source,
            threshold: filters.threshold,
            startYear: filters.startYear,
            endYear: filters.endYear,
          }),
        ]);

        if (!alive) return;
        setMapRows(mapRes.rows || []);
        setSummary(sumRes);
        setTopRows(topRes.rows || []);
        setNationalSeries(natRes.rows || []);
      } catch (e: any) {
        if (!alive) return;
        setError(e?.message || "Failed to load");
      } finally {
        if (alive) setLoading(false);
      }
    })();

    return () => {
      alive = false;
    };
  }, [filters.threshold, filters.startYear, filters.endYear, filters.mode, source]);

  useEffect(() => {
    let alive = true;

    (async () => {
      try {
        setCountySeries([]);
        if (!filters.selectedCountyCode) return;

        const res = await forestLossVisApi.timeseries({
          source,
          threshold: filters.threshold,
          startYear: filters.startYear,
          endYear: filters.endYear,
          county_code: filters.selectedCountyCode,
        });

        if (!alive) return;
        setCountySeries(res.rows || []);
      } catch (e) {
        // ignore county errors silently, optional
      }
    })();

    return () => {
      alive = false;
    };
  }, [
    filters.selectedCountyCode,
    filters.threshold,
    filters.startYear,
    filters.endYear,
    source,
  ]);

  return { loading, error, mapRows, nationalSeries, countySeries, topRows, summary };
}