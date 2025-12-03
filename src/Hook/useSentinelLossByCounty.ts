// src/hooks/useSentinelLossByCounty.ts
import { useEffect, useMemo, useState } from "react";

export type SentinelRow = {
  country: string;
  county: string;
  year: number;
  forestHaPrev: number;
  forestHaCurr: number;
  lossHa: number;
};

type HookResult = {
  loading: boolean;
  error: string | null;
  rows: SentinelRow[];
  rowsByCounty: Map<string, SentinelRow[]>; // key: county (lowercase)
};

function safeNumber(v: string | undefined): number {
  const n = Number(v);
  return Number.isFinite(n) ? n : 0;
}

// Very simple CSV parser (works if there are no commas inside values)
function parseSentinelCsv(text: string): SentinelRow[] {
  const lines = text.trim().split(/\r?\n/);
  if (lines.length < 2) return [];

  const [headerLine, ...rest] = lines;
  const headers = headerLine.split(",").map((h) => h.trim().toLowerCase());

  const idxCountry = headers.indexOf("country");
  const idxCounty = headers.indexOf("county");
  const idxYear = headers.indexOf("year");
  const idxForestPrev = headers.indexOf("forest_ha_prev");
  const idxForestCurr = headers.indexOf("forest_ha_curr");
  const idxLoss = headers.indexOf("loss_ha");

  return rest
    .map((line) => line.split(","))
    .filter((cols) => cols.length >= 5)
    .map((cols) => ({
      country: cols[idxCountry] ?? "Kenya",
      county: cols[idxCounty] ?? "Unknown",
      year: safeNumber(cols[idxYear]),
      forestHaPrev: safeNumber(cols[idxForestPrev]),
      forestHaCurr: safeNumber(cols[idxForestCurr]),
      lossHa: safeNumber(cols[idxLoss]),
    }))
    .filter((row) => row.year > 0);
}

export function useSentinelLossByCounty(
  targetYear: number
): HookResult {
  const [rawText, setRawText] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    let cancelled = false;

    async function loadCsv() {
      try {
        setLoading(true);
        const res = await fetch(
          "/data/kenya_sentinel_forest_loss_2015_2023.csv"
        );
        if (!res.ok) {
          throw new Error(`HTTP ${res.status}`);
        }
        const text = await res.text();
        if (!cancelled) {
          setRawText(text);
          setError(null);
        }
      } catch (e: any) {
        if (!cancelled) {
          setError(e?.message ?? "Failed to load CSV");
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    loadCsv();
    return () => {
      cancelled = true;
    };
  }, []);

  const { rows, rowsByCounty } = useMemo(() => {
    if (!rawText) {
      return { rows: [] as SentinelRow[], rowsByCounty: new Map() };
    }

    const parsed = parseSentinelCsv(rawText).filter(
      (r) => r.year === targetYear
    );

    const byCounty = new Map<string, SentinelRow[]>();
    for (const row of parsed) {
      const key = row.county.toLowerCase();
      const existing = byCounty.get(key) ?? [];
      existing.push(row);
      byCounty.set(key, existing);
    }

    return { rows: parsed, rowsByCounty: byCounty };
  }, [rawText, targetYear]);

  return { loading, error, rows, rowsByCounty };
}
