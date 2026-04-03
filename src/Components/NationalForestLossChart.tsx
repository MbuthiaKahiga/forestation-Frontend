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
import { usePredictions } from "../Hook/usePredictions";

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

const formatHa = (value: number) => `${Math.round(value).toLocaleString()} ha`;

const NationalForestLossChart: React.FC = () => {
  const { data, loading, error } = usePredictions();

  if (loading) {
    return <p className="text-sm text-slate-500">Loading predictions...</p>;
  }

  if (error) {
    return <p className="text-sm text-red-500">Error: {error}</p>;
  }

  if (!data.length) {
    return <p className="text-sm text-slate-500">No prediction data available.</p>;
  }

  const labels = data.map((item) => String(item.year));
  const values = data.map((item) => Number(item.predicted_loss));

  const minValue = Math.min(...values);
  const maxValue = Math.max(...values);
  const padding = (maxValue - minValue) * 0.12 || 1000;

  const chartData = {
    labels,
    datasets: [
      {
        type: "bar" as const,
        label: "Projected annual forest loss",
        data: values,
        backgroundColor: "rgba(16, 185, 129, 0.28)",
        borderColor: "rgba(5, 150, 105, 0.65)",
        borderWidth: 1,
        borderRadius: 8,
        maxBarThickness: 42,
        order: 2,
      },
      {
        type: "line" as const,
        label: "Trend line",
        data: values,
        borderColor: "rgba(13, 148, 136, 1)",
        backgroundColor: "rgba(13, 148, 136, 1)",
        borderWidth: 3,
        tension: 0.28,
        pointRadius: 4,
        pointHoverRadius: 5,
        pointBackgroundColor: "rgba(13, 148, 136, 1)",
        pointBorderColor: "#ffffff",
        pointBorderWidth: 2,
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
          boxWidth: 16,
          boxHeight: 16,
          usePointStyle: false,
          padding: 18,
        },
      },
      title: {
        display: true,
        text: "Projected National Forest Loss (2024–2030)",
        color: "#0f172a",
        font: {
          size: 18,
          weight: 700 as const,
        },
        padding: {
          top: 4,
          bottom: 18,
        },
      },
      tooltip: {
        backgroundColor: "rgba(15, 23, 42, 0.92)",
        titleColor: "#f8fafc",
        bodyColor: "#e2e8f0",
        padding: 12,
        callbacks: {
          label: (context: any) => {
            const value = Number(context.raw || 0);
            return `${context.dataset.label}: ${formatHa(value)}`;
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
          padding: {
            top: 10,
          },
        },
        ticks: {
          color: "#475569",
          font: {
            size: 12,
          },
        },
        grid: {
          display: false,
        },
        border: {
          color: "rgba(148, 163, 184, 0.35)",
        },
      },
      y: {
        min: Math.max(0, minValue - padding),
        max: maxValue + padding,
        title: {
          display: true,
          text: "Predicted forest loss (ha)",
          color: "#0f172a",
          font: {
            size: 13,
            weight: 600 as const,
          },
          padding: {
            bottom: 8,
          },
        },
        ticks: {
          color: "#475569",
          font: {
            size: 12,
          },
          callback: function (value: string | number) {
            return Number(value).toLocaleString();
          },
        },
        grid: {
          color: "rgba(148, 163, 184, 0.14)",
          drawBorder: false,
        },
        border: {
          color: "rgba(148, 163, 184, 0.35)",
        },
      },
    },
  };

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-4 md:p-6 shadow-sm">
      <div className="mb-2">
        <p className="text-sm text-slate-600">
          Bar columns show yearly projected loss, while the line highlights the overall trend.
        </p>
      </div>

      <div className="h-[420px] md:h-[460px]">
        <Chart type="bar" data={chartData} options={options} />
      </div>
    </section>
  );
};

export default NationalForestLossChart;