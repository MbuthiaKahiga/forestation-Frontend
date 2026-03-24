import React from "react";
import { LineChart, Line, CartesianGrid, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";
import type { LossSeriesRow } from "../../types/geo";

export default function LossTimeseriesChart({ data, mode }: { data: LossSeriesRow[]; mode: "ha" | "pct" }) {
  const key = mode === "ha" ? "loss_ha" : "loss_pct";

  return (
    <div style={{ width: "100%", height: 280 }}>
      <ResponsiveContainer>
        <LineChart data={data || []}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="year" />
          <YAxis />
          <Tooltip />
          <Line type="monotone" dataKey={key} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}