import React from "react";
import {
  BarChart,
  Bar,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";

type LossSeriesRow = {
  year: number;
  loss_ha: number;
  loss_pct: number;
};

const BAR_COLORS = [
  "#2E7D32",
  "#388E3C",
  "#43A047",
  "#4CAF50",
  "#66BB6A",
  "#2F855A",
];

export default function LossPeriodBarChart({
  data,
  mode,
}: {
  data: LossSeriesRow[];
  mode: "ha" | "pct";
}) {
  const key = mode === "ha" ? "loss_ha" : "loss_pct";
  const chartWidth = Math.max(900, (data?.length || 0) * 72);

  return (
    <div
      style={{
        width: "100%",
        maxWidth: "100%",
        minWidth: 0,
        overflowX: "auto",
        overflowY: "hidden",
        paddingBottom: 6,
      }}
    >
      <div
        style={{
          width: chartWidth,
          height: 320,
        }}
      >
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={data || []}
            margin={{ top: 8, right: 16, left: 8, bottom: 8 }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="#d9d9d9" />
            <XAxis
              dataKey="year"
              tickMargin={8}
              interval={0}
              tick={{ fill: "#555", fontSize: 12 }}
              axisLine={{ stroke: "#bfbfbf" }}
              tickLine={{ stroke: "#bfbfbf" }}
            />
            <YAxis
              tick={{ fill: "#555", fontSize: 12 }}
              axisLine={{ stroke: "#bfbfbf" }}
              tickLine={{ stroke: "#bfbfbf" }}
            />
            <Tooltip
              labelFormatter={(label) => `Year: ${label}`}
              formatter={(value) => {
                const numeric = Number(value ?? 0);
                return mode === "ha"
                  ? [`${numeric.toLocaleString()} ha`, "Forest loss"]
                  : [`${numeric.toFixed(2)}%`, "Forest loss"];
              }}
              contentStyle={{
                borderRadius: 10,
                border: "1px solid #d9ead9",
              }}
            />
            <Bar dataKey={key} radius={[6, 6, 0, 0]}>
              {(data || []).map((entry, index) => (
                <Cell
                  key={`cell-${entry.year}`}
                  fill={BAR_COLORS[index % BAR_COLORS.length]}
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}