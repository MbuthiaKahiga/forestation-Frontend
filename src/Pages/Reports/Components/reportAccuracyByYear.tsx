import type { ReportAccuracyByYearItem } from "../types";

function formatNumber(value?: number | null, digits = 2) {
  if (value === null || value === undefined || Number.isNaN(value)) return "—";
  return new Intl.NumberFormat("en-US", {
    minimumFractionDigits: 0,
    maximumFractionDigits: digits,
  }).format(value);
}

function formatPercent(value?: number | null, digits = 2) {
  if (value === null || value === undefined || Number.isNaN(value)) return "—";
  return `${formatNumber(value, digits)}%`;
}

interface Props {
  rows: ReportAccuracyByYearItem[];
}

export default function ReportAccuracyByYear({ rows }: Props) {
  if (!rows.length) return null;

  return (
    <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm">
      <div className="border-b border-slate-200 px-4 py-3">
        <h3 className="text-lg font-semibold text-slate-900">Year-by-year comparison</h3>
        <p className="text-sm text-slate-500">
          Compare selected source and reference source for each year separately.
        </p>
      </div>

      <table className="min-w-full text-sm">
        <thead className="bg-slate-50 text-slate-600">
          <tr>
            <th className="px-4 py-3 text-left">Year</th>
            <th className="px-4 py-3 text-right">Areas</th>
            <th className="px-4 py-3 text-right">MAE (ha)</th>
            <th className="px-4 py-3 text-right">RMSE (ha)</th>
            <th className="px-4 py-3 text-right">MAPE</th>
            <th className="px-4 py-3 text-right">R²</th>
            <th className="px-4 py-3 text-right">Bias (ha)</th>
            <th className="px-4 py-3 text-right">Class Accuracy</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.year} className="border-t border-slate-100">
              <td className="px-4 py-3 font-medium text-slate-800">{row.year}</td>
              <td className="px-4 py-3 text-right">{row.areaCount}</td>
              <td className="px-4 py-3 text-right">{formatNumber(row.regression?.mae, 2)}</td>
              <td className="px-4 py-3 text-right">{formatNumber(row.regression?.rmse, 2)}</td>
              <td className="px-4 py-3 text-right">{formatPercent(row.regression?.mape, 2)}</td>
              <td className="px-4 py-3 text-right">{formatNumber(row.regression?.r2, 4)}</td>
              <td className="px-4 py-3 text-right">{formatNumber(row.regression?.bias, 2)}</td>
              <td className="px-4 py-3 text-right">
                {row.classification
                  ? formatPercent(row.classification.accuracy * 100, 2)
                  : "—"}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}