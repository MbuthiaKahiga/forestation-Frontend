import React from "react";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import { Line } from "react-chartjs-2";
import { useManyForecasts } from "../Hook/useManyForecasts";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

interface Props {
  areaType: "county" | "region";
  title: string;
  source?: string;
  years?: number;
  areaId?: number | null;
  limit?: number;
  random?: boolean;
}

const palette = [
  "#0f766e",
  "#2563eb",
  "#7c3aed",
  "#ea580c",
  "#dc2626",
  "#65a30d",
  "#0891b2",
  "#db2777",
  "#9333ea",
  "#4f46e5",
];

const ForecastOnlyChart: React.FC<Props> = ({
  areaType,
  title,
  source = "HANSEN",
  years = 5,
  areaId,
  limit,
  random,
}) => {
  const { data, loading, error } = useManyForecasts({
    areaType,
    source,
    years,
    areaId,
    limit,
    random,
  });

  if (loading) return <p className="text-sm text-slate-500">Loading forecast...</p>;
  if (error) return <p className="text-sm text-red-500">Error: {error}</p>;
  if (!data || !data.series.length) {
    return <p className="text-sm text-slate-500">No forecast data available.</p>;
  }

  const labels = data.series[0]?.forecast.map((item) => String(item.year)) ?? [];

  const datasets = data.series.map((series, index) => ({
    label: series.areaName,
    data: labels.map((year) => {
      const point = series.forecast.find((item) => String(item.year) === year);
      return point ? point.loss_ha : null;
    }),
    borderColor: palette[index % palette.length],
    backgroundColor: palette[index % palette.length],
    tension: 0.28,
    borderWidth: 3,
    pointRadius: 3,
    pointHoverRadius: 5,
    fill: false,
  }));

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-4 md:p-6 shadow-sm">
      <div className="mb-3">
        <h3 className="text-lg font-semibold text-slate-900">{title}</h3>
        <p className="text-sm text-slate-600">
          Forecast-only view for {areaType === "region" ? "regions" : "counties"}.
        </p>
      </div>

      <div className="h-[420px]">
        <Line
          data={{ labels, datasets }}
          options={{
            responsive: true,
            maintainAspectRatio: false,
            interaction: {
              mode: "index",
              intersect: false,
            },
            plugins: {
              legend: {
                position: "top",
                align: "start",
              },
            },
            scales: {
              x: {
                title: {
                  display: true,
                  text: "Year",
                },
                grid: {
                  display: false,
                },
              },
              y: {
                title: {
                  display: true,
                  text: "Forecast forest loss (ha)",
                },
                ticks: {
                  callback: (value) => Number(value).toLocaleString(),
                },
              },
            },
          }}
        />
      </div>
    </section>
  );
};

export default ForecastOnlyChart;