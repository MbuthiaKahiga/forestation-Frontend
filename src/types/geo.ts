export type CountyGeoProps = {
  county_id: string;      // e.g "51402"
  county_name: string;    // "Vihiga"
  region_id: string;
  region_name: string;
};

export type CountyGeoJSON = GeoJSON.FeatureCollection<
  GeoJSON.Geometry,
  CountyGeoProps
>;

export type ForestLossMapRow = {
  county_code: number;
  county_name: string;
  loss_ha: number;
  baseline_ha: number;
  loss_pct: number;
  value: number; // depends on mode
};

export type ForestLossMapResponse = {
  ok: boolean;
  meta: {
    source: string;
    threshold: number;
    startYear: number;
    endYear: number;
    mode: "ha" | "pct";
  };
  rows: ForestLossMapRow[];
};

export type LossSeriesRow = {
  year: number;
  loss_ha: number;
  loss_pct: number;
};

export type SummaryResponse = {
  ok: boolean;
  meta: { source: string; threshold: number; startYear: number; endYear: number };
  total_loss_ha: number;
  total_baseline_ha: number;
  total_loss_pct: number;
  top_county: any | null;
};