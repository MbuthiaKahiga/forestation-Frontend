type Props = {
  totalLossHa?: number;
};

export default function ReportKpis({ totalLossHa }: Props) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">
        <p className="text-sm text-slate-500">Total loss (ha)</p>
        <p className="mt-2 text-2xl font-semibold text-slate-900">
          {totalLossHa !== undefined ? totalLossHa.toLocaleString() : "—"}
        </p>
      </div>

      <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">
        <p className="text-sm text-slate-500">Selection</p>
        <p className="mt-2 text-2xl font-semibold text-slate-900">Summary</p>
      </div>

      <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">
        <p className="text-sm text-slate-500">Insights</p>
        <p className="mt-2 text-2xl font-semibold text-slate-900">—</p>
      </div>
    </div>
  );
}
