import { apiGet, API_BASE } from "./api";
import type {
  ReportSource,
  ReportLevel,
  YearsResponse,
  SummaryResponse,
  BreakdownResponse,
} from "../Pages/Reports/types";

export const ReportsApi = {
  years: (source: ReportSource) =>
    apiGet<YearsResponse>("/api/reports/years", { source }),

  summary: (params: {
    source: ReportSource;
    startYear: number;
    endYear: number;
  }) =>
    apiGet<SummaryResponse>("/api/reports/summary", params),

  breakdown: (params: {
    source: ReportSource;
    level: ReportLevel;
    year?: number;
    startYear?: number;
    endYear?: number;
  }) =>
    apiGet<BreakdownResponse>("/api/reports/breakdown", params),

  downloadUrl: (params: {
    source: ReportSource;
    level: ReportLevel;
    format: "json" | "csv" | "pdf";
    year?: number;
    startYear?: number;
    endYear?: number;
  }) => {
    const url = new URL("/api/reports/download", API_BASE);

    Object.entries(params).forEach(([k, v]) => {
      if (v === undefined || v === null) return;
      url.searchParams.set(k, String(v));
    });

    return url.toString();
  },
};
