import React from "react";

type Props = {
  title: string;
  value: string | number;
  note?: string;
};

const StatCard: React.FC<Props> = ({ title, value, note }) => {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white shadow-sm p-4">
      <p className="text-xs text-slate-500 mb-1">{title}</p>
      <p className="text-3xl font-semibold text-emerald-600">{value}</p>
      {note && <p className="mt-2 text-[11px] text-slate-500">{note}</p>}
    </div>
  );
};

export default StatCard;
