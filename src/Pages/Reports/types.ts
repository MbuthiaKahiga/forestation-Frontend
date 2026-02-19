export type ReportLevel = "COUNTY" | "REGION";
export type ReportSource = "SENTINEL" | "HANSEN";

export type YearsResponse = {
  years: number[];
};

export type SummaryResponse = {
  total_loss_ha: number;
};

export type BreakdownRow = {
  id: string;     // county_id or region_id
  label: string; // county_name or region_name
  loss_ha: number;
};

export type BreakdownResponse = {
  rows: BreakdownRow[];
};
