export function getColor(value: number, mode: "ha" | "pct") {
  const v = Number(value || 0);

  if (mode === "ha") {
    if (v <= 0) return "#f7fbff";
    if (v < 100) return "#deebf7";
    if (v < 500) return "#c6dbef";
    if (v < 2000) return "#9ecae1";
    if (v < 6000) return "#6baed6";
    return "#2171b5";
  } else {
    if (v <= 0) return "#f7fbff";
    if (v < 1) return "#deebf7";
    if (v < 3) return "#c6dbef";
    if (v < 6) return "#9ecae1";
    if (v < 10) return "#6baed6";
    return "#2171b5";
  }
}