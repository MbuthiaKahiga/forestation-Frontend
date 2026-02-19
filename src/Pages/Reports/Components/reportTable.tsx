import type { BreakdownRow } from "../types";

export default function ReportTable({ rows }: { rows: BreakdownRow[] }) {
  const total = rows.reduce((s, r) => s + (r.loss_ha ?? 0), 0);

  return (
    <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
      <div className="px-5 py-4 border-b border-slate-200">
        <h3 className="font-semibold text-slate-900">Breakdown</h3>
        <p className="text-sm text-slate-500">Ranked by loss (ha)</p>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-slate-50 text-slate-600">
            <tr>
              <th className="text-left px-5 py-3">#</th>
              <th className="text-left px-5 py-3">Name / ID</th>
              
              <th className="text-right px-5 py-3">Loss (ha)</th>
              <th className="text-right px-5 py-3">% of total</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r, i) => {
              const pct = total > 0 ? (r.loss_ha / total) * 100 : 0;
              return (
                // <tr key={`${r.id ?? "row"}-${i}`} className="border-t border-slate-100">
                <tr key={`${r.id}-${i}`} className="border-t border-slate-100">
                  <td className="px-5 py-3">{i + 1}</td>
                  <td className="px-5 py-3">{r.label}</td>
                  <td className="px-5 py-3 text-right">{r.loss_ha.toLocaleString()}</td>
                  <td className="px-5 py-3 text-right">{pct.toFixed(1)}%</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
