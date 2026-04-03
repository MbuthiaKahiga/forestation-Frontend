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
  description?: string;
  source?: string;
  years?: number;
  areaId?: number | null;
  limit?: number;
  random?: boolean;
  height?: number;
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
  "#14b8a6",
  "#f59e0b",
  "#16a34a",
  "#0284c7",
  "#be123c",
  "#6d28d9",
];

const MultiAreaForecastChart: React.FC<Props> = ({
  areaType,
  title,
  description,
  source = "HANSEN",
  years = 5,
  areaId,
  limit,
  random,
  height = 460,
}) => {
  const { data, loading, error } = useManyForecasts({
    areaType,
    source,
    years,
    areaId,
    limit,
    random,
  });

  if (loading) {
    return (
      <section className="rounded-2xl border border-slate-200 bg-white p-4 md:p-6 shadow-sm">
        <p className="text-sm text-slate-500">Loading forecast...</p>
      </section>
    );
  }

  if (error) {
    return (
      <section className="rounded-2xl border border-slate-200 bg-white p-4 md:p-6 shadow-sm">
        <p className="text-sm text-red-500">Error: {error}</p>
      </section>
    );
  }

  if (!data || !data.series.length) {
    return (
      <section className="rounded-2xl border border-slate-200 bg-white p-4 md:p-6 shadow-sm">
        <p className="text-sm text-slate-500">No forecast data available.</p>
      </section>
    );
  }

  const labels = Array.from(
    new Set(
      data.series.flatMap((series) =>
        series.forecast.map((point) => String(point.year))
      )
    )
  ).sort();

  const datasets = data.series.map((series, index) => {
    const color = palette[index % palette.length];

    return {
      label: series.areaName,
      data: labels.map((year) => {
        const point = series.forecast.find(
          (item) => String(item.year) === year
        );
        return point ? point.loss_ha : null;
      }),
      borderColor: color,
      backgroundColor: color,
      tension: 0.28,
      borderWidth: 2.5,
      pointRadius: 2,
      pointHoverRadius: 4,
      borderDash: [6, 6],
      fill: false,
    };
  });

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-4 md:p-6 shadow-sm">
      <div className="mb-4 space-y-2">
        <div className="flex items-center justify-between gap-3 flex-wrap">
          <div>
            <h3 className="text-lg md:text-xl font-semibold text-slate-900">
              {title}
            </h3>
            <p className="text-sm text-slate-600">
              {description ??
                `Projected forest loss trends for ${
                  areaType === "region" ? "all regions" : "all counties"
                }.`}
            </p>
          </div>

          <div className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-medium text-slate-600">
            Forecast only
          </div>
        </div>

        <div className="rounded-xl bg-slate-50 px-3 py-2 text-xs text-slate-600">
          Dashed lines represent projected forest loss values from the prediction
          model.
        </div>
      </div>

      <div style={{ height }}>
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
                labels: {
                  usePointStyle: true,
                  boxWidth: 10,
                  boxHeight: 10,
                  padding: 14,
                },
              },
              tooltip: {
                callbacks: {
                  label: (context) => {
                    const value = context.raw as number | null;
                    if (value == null) return `${context.dataset.label}: —`;
                    return `${context.dataset.label}: ${value.toLocaleString()} ha`;
                  },
                },
              },
            },
            scales: {
              x: {
                title: {
                  display: true,
                  text: "Year",
                  color: "#0f172a",
                  // font: {
                  //   weight: "600",
                  // },
                },
                grid: {
                  display: false,
                },
                ticks: {
                  color: "#475569",
                },
              },
              y: {
                beginAtZero: true,
                title: {
                  display: true,
                  text: "Forecast forest loss (ha)",
                  color: "#0f172a",
                  // font: {
                  //   weight: "600",
                  // },
                },
                ticks: {
                  color: "#475569",
                  callback: (value) => Number(value).toLocaleString(),
                },
                grid: {
                  color: "rgba(148, 163, 184, 0.18)",
                },
              },
            },
          }}
        />
      </div>
    </section>
  );
};

export default MultiAreaForecastChart;