import { API_BASE } from "./api";

type Mode = "ha" | "pct";

function qs(params: Record<string, any>) {
  const s = new URLSearchParams();
  Object.entries(params).forEach(([k, v]) => {
    if (v === undefined || v === null || v === "") return;
    s.set(k, String(v));
  });
  return s.toString();
}

async function getJson<T>(url: string): Promise<T> {
  const res = await fetch(url);

  const contentType = res.headers.get("content-type") || "";                                                                                                                                                                                                                                      
  const raw = await res.text();

  if (!contentType.includes("application/json")) {
    console.error("Non-JSON response from:", url);
    console.error("Response body:", raw);
    throw new Error(`Expected JSON but got ${contentType || "unknown content type"}`);
  }

  let data: any;
  try {
    data = JSON.parse(raw);
  } catch {
    console.error("Invalid JSON from:", url);
    console.error("Response body:", raw);
    throw new Error("Server returned invalid JSON");
  }

  if (!res.ok) {
    throw new Error(data?.message || `HTTP ${res.status}`);
  }

  if (!data?.ok) {
    throw new Error(data?.message || "Request failed");               
  }

  return data as T;
}

export const                                                                                                                                                                                                                                                                  forestLossVisApi = {
  years: () =>
    getJson<{ ok: boolean; years: number[] }>(`${API_BASE}/api/forest_loss/years`),

  map: (p: { source?: string; threshold: number; startYear: number; endYear: number; mode: Mode }) =>
    getJson<any>(`${API_BASE}/api/forest_loss/map?${qs(p)}`),

  summary: (p: { source?: string; threshold: number; startYear: number; endYear: number }) =>
    getJson<any>(`${API_BASE}/api/forest_loss/summary?${qs(p)}`),

  timeseries: (p: { source?: string; threshold: number; startYear: number; endYear: number; county_code?: number }) =>
    getJson<any>(`${API_BASE}/api/forest_loss/timeseries?${qs(p)}`),

  top: (p: { source?: string; threshold: number; startYear: number; endYear: number; limit?: number; mode: Mode }) =>
    getJson<any>(`${API_BASE}/api/forest_loss/top?${qs(p)}`),

  areas: (p: { threshold: number }) =>
    getJson<any>(`${API_BASE}/api/forest_loss/areas?${qs(p)}`),

  barSeries: (p: {
    source?: string;
    threshold: number;
    startYear: number;
    endYear: number;
    scope: "county" | "region";
    county_code?: number | null;
    region_id?: number | null;
  }) => getJson<any>(`${API_BASE}/api/forest_loss/bar-series?${qs(p)}`),
};