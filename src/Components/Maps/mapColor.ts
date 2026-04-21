export function normalizePctValue(value: number) {
  if (!Number.isFinite(value)) return 0;

  // If values look like fractions (e.g. 0.007 = 0.7%), convert to percent
  if (value > 0 && value <= 1) {
    return value * 100;
  }

  return value;
}

export function getColor(value: number, mode: "ha" | "pct") {
  if (!Number.isFinite(value) || value <= 0) {
    return "#f8fafc";
  }

  if (mode === "pct") {
    const pct = normalizePctValue(value);

    if (pct > 5) return "#7f1d1d";
    if (pct > 2) return "#b91c1c";
    if (pct > 1) return "#dc2626";
    if (pct > 0.5) return "#f97316";
    if (pct > 0.1) return "#facc15";
    return "#dcfce7";
  }

  // hectares
  if (value > 50000) return "#7f1d1d";
  if (value > 10000) return "#b91c1c";
  if (value > 5000) return "#dc2626";
  if (value > 1000) return "#f97316";
  if (value > 100) return "#facc15";
  return "#dcfce7";
}