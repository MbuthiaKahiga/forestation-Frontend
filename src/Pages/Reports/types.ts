export type ReportLevel = "COUNTY" | "REGION";
export type ReportSource = "SENTINEL" | "HANSEN";

export type YearsResponse = {
  years: number[];
};

export type SummaryResponse = {
  total_loss_ha: number;
};

export type BreakdownRow = {
  id: string;     
  label: string; 
  loss_ha: number;
};

export type BreakdownResponse = {
  rows: BreakdownRow[];
};

//accuracy
export type RiskLabel = "LOW" | "MEDIUM" | "HIGH";

export interface ReportAccuracyPair {
  areaId: number;
  areaName: string;
  actualLoss: number;
  predictedLoss: number;
  error: number;
  absError: number;
  pctError: number | null;
  actualClass: RiskLabel;
  predictedClass: RiskLabel;
}

export interface ReportRegressionMetrics {
  sampleSize: number;
  mae: number | null;
  rmse: number | null;
  mape: number | null;
  r2: number | null;
  bias: number | null;
  within10pctCount: number;
  within20pctCount: number;
  within10pctRate: number | null;
  within20pctRate: number | null;
}

export interface ReportClassificationRow {
  actual: RiskLabel;
  LOW: number;
  MEDIUM: number;
  HIGH: number;
  total: number;
}

export interface ReportPerClassMetric {
  precision: number;
  recall: number;
  f1: number;
  support: number;
  predictedCount: number;
}

export interface ReportClassificationMetrics {
  labels: RiskLabel[];
  thresholds: {
    method: string;
    lowMax: number;
    mediumMax: number;
  };
  matrix: Record<RiskLabel, Record<RiskLabel, number>>;
  rows: ReportClassificationRow[];
  accuracy: number;
  macroPrecision: number;
  macroRecall: number;
  macroF1: number;
  perClass: Record<RiskLabel, ReportPerClassMetric>;
}

export interface ReportAccuracyResponse {
  ok: boolean;
  filters: {
    level: ReportLevel;
    from: number;
    to: number;
    source: ReportSource;
    referenceSource: ReportSource;
  };
  summary: {
    areaCount: number;
    unmatchedCount: number;
    note?: string;
  };
  regression: ReportRegressionMetrics | null;
  classification: ReportClassificationMetrics | null;
  topErrors: ReportAccuracyPair[];
  pairs: ReportAccuracyPair[];
  byYear: ReportAccuracyByYearItem[];
  message?: string;
}

export interface ReportAccuracyByYearItem {
  year: number;
  areaCount: number;
  regression: ReportRegressionMetrics | null;
  classification: ReportClassificationMetrics | null;
  topErrors: ReportAccuracyPair[];
}