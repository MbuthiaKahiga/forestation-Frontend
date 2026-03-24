
import { BarChart, Bar, CartesianGrid, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";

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

  return (
    <div style={{ width: "100%", height: 320 }}>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart
          data={data}
          layout="vertical"
          margin={{ top: 10, right: 20, bottom: 10, left: 100 }}
        >
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis type="number" />
          <YAxis type="category" dataKey="county" width={140} />
          <Tooltip />
          <Bar dataKey="value" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}