import { useEffect, useState } from "react";

export interface Prediction {
  year: number;
  predicted_loss: number;
}

export const usePredictions = () => {
  const [data, setData] = useState<Prediction[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    const fetchData = async () => {
      try {
        setLoading(true);
        setError(null);

        const response = await fetch("/api/predictions/national", {
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error(`Request failed with status ${response.status}`);
        }

        const contentType = response.headers.get("content-type") || "";
        if (!contentType.includes("application/json")) {
          const text = await response.text();
          throw new Error(`Expected JSON but got: ${text.slice(0, 100)}`);
        }

        const result = await response.json();

        if (!Array.isArray(result)) {
          throw new Error("Invalid national prediction response");
        }

        setData(result);
      } catch (error: unknown) {
        if (error instanceof Error && error.name !== "AbortError") {
          setError(error.message);
        }
      } finally {
        setLoading(false);
      }
    };

    fetchData();

    return () => controller.abort();
  }, []);

  return { data, loading, error };
};