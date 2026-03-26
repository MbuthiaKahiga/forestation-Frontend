import { useEffect, useMemo, useState } from "react";
import { forestLossVisApi } from "../apiServices/forestLossVisApi";

type Scope = "county" | "region";

type CountyOption = {
  county_code: number;
  county_name: string;
};

type RegionOption = {
  region_id: number;
  region_name: string;
};

type LossSeriesRow = {
  year: number;
  loss_ha: number;
  loss_pct: number;
};

export function useForestLossAreaPeriod(filters: {
  threshold: number;
  startYear: number;
  endYear: number;
  source?: string;
}) {
  const source = (filters.source || "HANSEN").toUpperCase();

  const [scope, setScope] = useState<Scope>("county");
  const [counties, setCounties] = useState<CountyOption[]>([]);
  const [regions, setRegions] = useState<RegionOption[]>([]);
  const [countyCode, setCountyCode] = useState<number | null>(null);
  const [regionId, setRegionId] = useState<number | null>(null);
  const [periodStartYear, setPeriodStartYear] = useState(filters.startYear);
  const [periodEndYear, setPeriodEndYear] = useState(filters.endYear);

  const [rows, setRows] = useState<LossSeriesRow[]>([]);
  const [loading, setLoading] = useState(false);
  const [areasLoading, setAreasLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const yearOptions = useMemo(() => {
    const start = filters.startYear;
    const end = filters.endYear;
    return Array.from({ length: end - start + 1 }, (_, i) => start + i);
  }, [filters.startYear, filters.endYear]);

  useEffect(() => {
    setPeriodStartYear(filters.startYear);
    setPeriodEndYear(filters.endYear);
  }, [filters.startYear, filters.endYear]);

  useEffect(() => {
    let alive = true;

    (async () => {
      try {
        setAreasLoading(true);
        setError(null);

        const res = await forestLossVisApi.areas({
          threshold: filters.threshold,
        });

        console.log("areas response:", res);

        if (!alive) return;

        const nextCounties = res?.counties || [];
        const nextRegions = res?.regions || [];

        setCounties(nextCounties);
        setRegions(nextRegions);
        setCountyCode(nextCounties[0]?.county_code ?? null);
        setRegionId(nextRegions[0]?.region_id ?? null);
      } catch (e: any) {
        if (!alive) return;
        setError(e?.message || "Failed to load county and region options");
      } finally {
        if (alive) setAreasLoading(false);
      }
    })();

    return () => {
      alive = false;
    };
  }, [filters.threshold]);

  useEffect(() => {
    let alive = true;

    (async () => {
      try {
        setRows([]);
        setError(null);

        if (periodStartYear > periodEndYear) return;
        if (scope === "county" && countyCode == null) return;
        if (scope === "region" && regionId == null) return;

        setLoading(true);

        const res = await forestLossVisApi.barSeries({
          source,
          threshold: filters.threshold,
          startYear: periodStartYear,
          endYear: periodEndYear,
          scope,
          county_code: scope === "county" ? countyCode : null,
          region_id: scope === "region" ? regionId : null,
        });

        if (!alive) return;
        setRows(res?.rows || []);
      } catch (e: any) {
        if (!alive) return;
        setError(e?.message || "Failed to load chart data");
      } finally {
        if (alive) setLoading(false);
      }
    })();

    return () => {
      alive = false;
    };
  }, [
    scope,
    countyCode,
    regionId,
    periodStartYear,
    periodEndYear,
    filters.threshold,
    source,
  ]);

  return {
    scope,
    setScope,
    counties,
    regions,
    countyCode,
    setCountyCode,
    regionId,
    setRegionId,
    periodStartYear,
    setPeriodStartYear,
    periodEndYear,
    setPeriodEndYear,
    yearOptions,
    rows,
    loading,
    areasLoading,
    error,
  };
}