import { useEffect, useMemo, useState } from "react";

interface AreaOption {
  id: number;
  name: string;
}

interface AreasResponse {
  ok: boolean;
  counties: Array<{ county_id: number; county_name: string }>;
  regions: Array<{ region_id: number; region_name: string }>;
}

export const usePredictionAreas = () => {
  const [regions, setRegions] = useState<AreaOption[]>([]);
  const [counties, setCounties] = useState<AreaOption[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    const fetchAreas = async () => {
      try {
        setLoading(true);
        setError(null);

        const res = await fetch("/api/forest_loss/areas?threshold=30", {
          signal: controller.signal,
        });

        if (!res.ok) {
          throw new Error(`Request failed with status ${res.status}`);
        }

        const json: AreasResponse = await res.json();

        if (!json.ok) {
          throw new Error("Failed to load area options");
        }

        setRegions(
          (json.regions ?? [])
            .map((item) => ({
              id: item.region_id,
              name: item.region_name,
            }))
            .sort((a, b) => a.name.localeCompare(b.name))
        );

        setCounties(
          (json.counties ?? [])
            .map((item) => ({
              id: item.county_id,
              name: item.county_name,
            }))
            .sort((a, b) => a.name.localeCompare(b.name))
        );
      } catch (err: unknown) {
        if (err instanceof Error && err.name !== "AbortError") {
          setError(err.message);
        }
      } finally {
        setLoading(false);
      }
    };

    fetchAreas();

    return () => controller.abort();
  }, []);

  return { regions, counties, loading, error };
};