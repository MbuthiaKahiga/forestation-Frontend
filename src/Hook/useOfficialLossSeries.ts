// src/Hook/useOfficialLossSeries.ts
import { useEffect, useMemo, useState } from "react";

export type LossRow = {
  county: string;
  year: number;
  lossHa: number;
  source: "HANSEN" | "SENTINEL";
};

const SENTINEL_CSV = "/data/kenya_sentinel_forest_loss_2015_2023.csv";
const HANSEN_CSV = "/data/kenya_hansen_forest_loss_2001_2014.csv";

// ---------- CSV parsing helpers ----------
function parseCsvLine(line: string): string[] {
  const out: string[] = [];
  let cur = "";
  let inQuotes = false;

  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (ch === '"') {
      if (inQuotes && line[i + 1] === '"') {
        cur += '"';
        i++;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (ch === "," && !inQuotes) {
      out.push(cur);
      cur = "";
    } else {
      cur += ch;
    }
  }

  out.push(cur);
  return out.map((s) => s.trim());
}

function safeNum(v: string): number {
  const n = Number(v);
  return Number.isFinite(n) ? n : 0;
}

async function loadCsv(url: string) {
  const res = await fetch(url, { cache: "force-cache" });

  if (!res.ok) {
    throw new Error(`Failed to load ${url} (HTTP ${res.status})`);
  }

  const text = await res.text();

  // If Vite SPA fallback returns HTML, detect it early
  const trimmed = text.trim();
  if (trimmed.startsWith("<!DOCTYPE html") || trimmed.startsWith("<html")) {
    throw new Error(`Fetched HTML instead of CSV for ${url}. File missing or wrong path.`);
  }

  const lines = text.split(/\r?\n/).filter(Boolean);
  if (lines.length < 2) return { header: [], rows: [] as string[][] };

  // strip BOM if present
  const firstLine = lines[0].replace(/^\uFEFF/, "");

  const header = parseCsvLine(firstLine);
  const rows = lines.slice(1).map(parseCsvLine);

  return { header, rows };
}

function findIndexAny(header: string[], candidates: string[]) {
  const lower = header.map((h) => h.trim().toLowerCase());
  for (const c of candidates) {
    const idx = lower.indexOf(c.toLowerCase());
    if (idx !== -1) return idx;
  }
  return -1;
}

function toLossRows(
  header: string[],
  rows: string[][],
  source: "HANSEN" | "SENTINEL"
): LossRow[] {
  const idxCounty = findIndexAny(header, [
    "county",
    "counties",
    "region",
    "adm1_name",
    "admin1",
    "name_1",
    "county_name",
  ]);

  const idxYear = findIndexAny(header, ["year", "lossyear", "yr", "date_year"]);

  const idxLoss = findIndexAny(header, [
    "loss_ha",
    "lossha",
    "loss_ha_sum",
    "loss",
    "lossarea_ha",
    "area_ha",
    "loss_area_ha",
  ]);

  if (idxCounty === -1 || idxYear === -1 || idxLoss === -1) {
    throw new Error(
      `CSV (${source}) missing required columns. Found headers: [${header.join(", ")}]`
    );
  }

  const out: LossRow[] = [];

  for (const cols of rows) {
    const county = (cols[idxCounty] || "").trim();
    const yearRaw = (cols[idxYear] || "").trim();
    const lossRaw = (cols[idxLoss] || "").trim();

    if (!county) continue;

    let year = safeNum(yearRaw);

    // If Hansen uses "lossyear" style values 1..N (1=2001), map to 2000+year
    if (source === "HANSEN" && Number.isFinite(year) && year > 0 && year < 100) {
      year = year + 2000;
    }

    const lossHa = safeNum(lossRaw);
    if (!Number.isFinite(year) || !Number.isFinite(lossHa)) continue;

    out.push({ county, year, lossHa, source });
  }

  return out;
}

// ---------- Download helpers ----------
function downloadText(filename: string, text: string) {
  const blob = new Blob([text], { type: "text/csv;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

// ---------- Hook ----------
export function useOfficialLossSeries() {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [allRows, setAllRows] = useState<LossRow[]>([]);

  useEffect(() => {
    let cancelled = false;

    async function run() {
      try {
        setLoading(true);
        setError(null);

        // Sentinel must exist for current MVP
        const sent = await loadCsv(SENTINEL_CSV);
        const sentinelRows = toLossRows(sent.header, sent.rows, "SENTINEL");

        // Hansen is optional for now (Option 1)
        let hansenRows: LossRow[] = [];
        try {
          const hans = await loadCsv(HANSEN_CSV);
          hansenRows = toLossRows(hans.header, hans.rows, "HANSEN");
        } catch (e) {
          // Don't crash dashboard—just warn and proceed Sentinel-only
          console.warn(
            "Hansen CSV missing/unavailable. Running Sentinel-only mode.",
            e
          );
        }

        const combined = [...hansenRows, ...sentinelRows];

        if (!cancelled) setAllRows(combined);
      } catch (e: any) {
        if (!cancelled) setError(e?.message ?? "Failed to load datasets");
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    run();
    return () => {
      cancelled = true;
    };
  }, []);

  // Official view:
  // - Hansen <= 2014 (if present)
  // - Sentinel >= 2015
  // If Hansen not present, Sentinel-only series still works.
  const officialRows = useMemo(() => {
    return allRows.filter((r) => {
      if (r.year <= 2014) return r.source === "HANSEN";
      return r.source === "SENTINEL";
    });
  }, [allRows]);

  // Totals per year (for charts / summary)
  const series = useMemo(() => {
    const map = new Map<
      number,
      { year: number; lossHa: number; source: "HANSEN" | "SENTINEL" }
    >();

    for (const r of officialRows) {
      const prev = map.get(r.year);
      if (!prev) {
        map.set(r.year, { year: r.year, lossHa: r.lossHa, source: r.source });
      } else {
        prev.lossHa += r.lossHa;
      }
    }

    return Array.from(map.values()).sort((a, b) => a.year - b.year);
  }, [officialRows]);

  // Aggregated county rows for a year
  const getYearRows = (year: number) => {
    const rows = officialRows.filter((r) => r.year === year);
    const byCounty = new Map<string, LossRow>();

    for (const r of rows) {
      const key = r.county.toLowerCase();
      const prev = byCounty.get(key);
      if (!prev) byCounty.set(key, { ...r, county: r.county.trim() });
      else prev.lossHa += r.lossHa;
    }

    return Array.from(byCounty.values()).sort((a, b) => b.lossHa - a.lossHa);
  };

  // Download county table for selected year
  const downloadYearCsv = (year: number) => {
    const rows = getYearRows(year);
    const header = "year,county,loss_ha,source\n";
    const body = rows
      .map(
        (r) =>
          `${r.year},"${r.county.replace(/"/g, '""')}",${r.lossHa.toFixed(
            2
          )},${r.source}`
      )
      .join("\n");
    downloadText(`official_forest_loss_${year}.csv`, header + body + "\n");
  };

  // Download full totals series
  const downloadSeriesCsv = () => {
    const header = "year,total_loss_ha,source\n";
    const body = series
      .map((r) => `${r.year},${r.lossHa.toFixed(2)},${r.source}`)
      .join("\n");
    downloadText(
      `official_forest_loss_series_2001_present.csv`,
      header + body + "\n"
    );
  };

  return {
    loading,
    error,
    officialRows,
    series,
    getYearRows,
    downloadYearCsv,
    downloadSeriesCsv,
  };
}
