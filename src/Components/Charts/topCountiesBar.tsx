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

export default function TopCountiesBar({
  rows,
  mode,
}: {
  rows: any[];
  mode: "ha" | "pct";
}) {
  const data = (rows || [])
    .map((r) => ({
      county: r.county_name ?? r.county ?? r.name ?? "Unknown",
      value: Number(
        mode === "ha"
          ? r.total_loss_ha ?? r.loss_ha
          : r.total_loss_pct ?? r.loss_pct
      ),
    }))
    .filter((r) => Number.isFinite(r.value) && r.value > 0);

  const colors = [
    "#14532d",
    "#166534",
    "#15803d",
    "#16a34a",
    "#22c55e",
    "#4ade80",
    "#65a30d",
    "#84cc16",
    "#0f766e",
    "#14b8a6",
  ];

  const chartHeight = Math.max(320, data.length * 42);

  return (
    <div style={{ width: "100%", height: chartHeight }}>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart
          data={data}
          layout="vertical"
          margin={{ top: 10, right: 20, bottom: 10, left: 140 }}
          barCategoryGap={10}
        >
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis
            type="number"
            tick={{ fontSize: 12 }}
          />
          <YAxis
            type="category"
            dataKey="county"
            width={160}
            tick={{ fontSize: 13 }}
            interval={0}
          />
          <Tooltip
            formatter={(value) => [
              mode === "ha" ? `${Number(value).toFixed(2)} ha` : `${Number(value).toFixed(2)}%`,
              mode === "ha" ? "Loss" : "Loss %",
            ]}
          />
          <Bar dataKey="value" radius={[0, 6, 6, 0]} barSize={24}>
            {data.map((_, index) => (
              <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}