import { useEffect, useState } from "react";

export interface ForecastPoint {
  year: number;
  loss_ha: number;
}

export interface ForecastSeries {
  areaId: number;
  areaName: string;
  forecast: ForecastPoint[];
}

export interface ManyForecastResponse {
  ok: boolean;
  areaType: "county" | "region";
  source: string;
  years: number;
  series: ForecastSeries[];
}

interface Params {
  areaType: "county" | "region";
  source?: string;
  years?: number;
  areaId?: number | null;
  limit?: number;
  random?: boolean;
}

export const useManyForecasts = ({
  areaType,
  source = "HANSEN",
  years = 5,
  areaId,
  limit,
  random,
}: Params) => {
  const [data, setData] = useState<ManyForecastResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    const fetchData = async () => {
      try {
        setLoading(true);
        setError(null);

        const params = new URLSearchParams({
          areaType,
          source,
          years: String(years),
        });

        if (areaId != null) params.set("areaId", String(areaId));
        if (limit != null) params.set("limit", String(limit));
        if (typeof random === "boolean") params.set("random", String(random));

        const res = await fetch(
          `/api/predictions/forecast-many?${params.toString()}`,
          { signal: controller.signal }
        );

        if (!res.ok) {
          throw new Error(`Request failed with status ${res.status}`);
        }

        const json = await res.json();

        if (!json.ok) {
          throw new Error(json.message || "Failed to load forecasts");
        }

        setData(json);
      } catch (err: unknown) {
        if (err instanceof Error && err.name !== "AbortError") {
          setError(err.message);
        }
      } finally {
        setLoading(false);
      }
    };

    fetchData();

    return () => controller.abort();
  }, [areaType, source, years, areaId, limit, random]);

  return { data, loading, error };
};