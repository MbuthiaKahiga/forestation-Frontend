import React from "react";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import { Chart } from "react-chartjs-2";
import { useAreaForecast } from "../Hook/useAreaForecast";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend
);

interface Props {
  areaType: "county" | "region";
  areaId: number;
  title?: string;
  source?: string;
  years?: number;
}

const AreaForecastChart: React.FC<Props> = ({
  areaType,
  areaId,
  title,
  source = "HANSEN",
  years = 5,
}) => {
  const { data, loading, error } = useAreaForecast({
    areaType,
    areaId,
    source,
    years,
  });

  if (loading) {
    return <p className="text-sm text-slate-500">Loading forecast...</p>;
  }

  if (error) {
    return <p className="text-sm text-red-500">Error: {error}</p>;
  }

  if (!data || (!data.historical.length && !data.forecast.length)) {
    return <p className="text-sm text-slate-500">No forecast data available.</p>;
  }

  const historicalLabels = data.historical.map((item) => String(item.year));
  const forecastLabels = data.forecast.map((item) => String(item.year));
  const labels = [...historicalLabels, ...forecastLabels];

  const historicalMap = new Map(data.historical.map((d) => [String(d.year), d.loss_ha]));
  const forecastMap = new Map(data.forecast.map((d) => [String(d.year), d.loss_ha]));

  const historicalBarData = labels.map((year) =>
    historicalMap.has(year) ? historicalMap.get(year) : null
  );

  const historicalLineData = labels.map((year) =>
    historicalMap.has(year) ? historicalMap.get(year) : null
  );

  const forecastLineData = labels.map((year) =>
    forecastMap.has(year) ? forecastMap.get(year) : null
  );

  const chartData = {
    labels,
    datasets: [
      {
        type: "bar" as const,
        label: "Historical loss",
        data: historicalBarData,
        backgroundColor: "rgba(16, 185, 129, 0.28)",
        borderColor: "rgba(5, 150, 105, 0.7)",
        borderWidth: 1,
        borderRadius: 6,
        maxBarThickness: 32,
        order: 3,
      },
      {
        type: "line" as const,
        label: "Historical trend",
        data: historicalLineData,
        borderColor: "rgba(13, 148, 136, 1)",
        backgroundColor: "rgba(13, 148, 136, 1)",
        tension: 0.25,
        borderWidth: 3,
        pointRadius: 3,
        pointHoverRadius: 4,
        fill: false,
        order: 2,
      },
      {
        type: "line" as const,
        label: "Forecast",
        data: forecastLineData,
        borderColor: "rgba(249, 115, 22, 1)",
        backgroundColor: "rgba(249, 115, 22, 1)",
        tension: 0.25,
        borderWidth: 3,
        pointRadius: 4,
        pointHoverRadius: 5,
        pointStyle: "circle" as const,
        borderDash: [8, 6],
        fill: false,
        order: 1,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    interaction: {
      mode: "index" as const,
      intersect: false,
    },
    plugins: {
      legend: {
        position: "top" as const,
        align: "start" as const,
        labels: {
          color: "#334155",
          font: {
            size: 12,
            weight: 500 as const,
          },
          padding: 16,
        },
      },
      title: {
        display: true,
        text:
          title ||
          `${data.areaName} ${data.areaType === "county" ? "County" : "Region"} Forest Loss Forecast`,
        color: "#0f172a",
        font: {
          size: 18,
          weight: 700 as const,
        },
        padding: {
          top: 4,
          bottom: 16,
        },
      },
      tooltip: {
        callbacks: {
          label: (context: any) => {
            const value = context.raw;
            if (value == null) return "";
            return `${context.dataset.label}: ${Number(value).toLocaleString()} ha`;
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
          font: {
            size: 13,
            weight: 600 as const,
          },
        },
        ticks: {
          color: "#475569",
        },
        grid: {
          display: false,
        },
      },
      y: {
        title: {
          display: true,
          text: "Forest loss (ha)",
          color: "#0f172a",
          font: {
            size: 13,
            weight: 600 as const,
          },
        },
        ticks: {
          color: "#475569",
          callback: function (value: string | number) {
            return Number(value).toLocaleString();
          },
        },
        grid: {
          color: "rgba(148, 163, 184, 0.14)",
        },
      },
    },
  };

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-4 md:p-6 shadow-sm">
      <div className="mb-2">
        <p className="text-sm text-slate-600">
          Historical values are shown as bars and a solid trend line. Forecast values are shown as a dashed line.
        </p>
      </div>

      <div className="h-[420px] md:h-[460px]">
        <Chart type="bar" data={chartData} options={options} />
      </div>
    </section>
  );
};

export default AreaForecastChart;