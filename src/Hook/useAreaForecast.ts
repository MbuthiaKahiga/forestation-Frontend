import { useEffect, useState } from "react";

export interface LossPoint {
  year: number;
  loss_ha: number;
}

export interface AreaForecastResponse {
  ok: boolean;
  areaType: "county" | "region";
  areaId: number;
  areaName: string | null;
  source: string;
  historical: LossPoint[];
  forecast: LossPoint[];
}

interface UseAreaForecastParams {
  areaType: "county" | "region";
  areaId: number | null;
  source?: string;
  years?: number;
}

export const useAreaForecast = ({
  areaType,
  areaId,
  source = "HANSEN",
  years = 5,
}: UseAreaForecastParams) => {
  const [data, setData] = useState<AreaForecastResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!areaId) return;

    const controller = new AbortController();

    const fetchForecast = async () => {
      try {
        setLoading(true);
        setError(null);

        const params = new URLSearchParams({
          areaType,
          areaId: String(areaId),
          source,
          years: String(years),
        });

        const res = await fetch(`/api/predictions/forecast?${params.toString()}`, {
          signal: controller.signal,
        });

        if (!res.ok) {
          throw new Error(`Request failed with status ${res.status}`);
        }

        const json = await res.json();

        if (!json.ok) {
          throw new Error(json.message || "Failed to load forecast");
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

    fetchForecast();

    return () => controller.abort();
  }, [areaType, areaId, source, years]);

  return { data, loading, error };
};