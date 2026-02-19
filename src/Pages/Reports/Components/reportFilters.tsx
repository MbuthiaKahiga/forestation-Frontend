import type { ReportLevel, ReportSource } from "../types";

type Props = {
  years: number[];
  source: ReportSource;
  level: ReportLevel;
  fromYear: number;
  toYear: number;
  onChange: (next: Partial<{ source: ReportSource; level: ReportLevel; fromYear: number; toYear: number }>) => void;
  onApply: () => void;
};


export default function ReportFilters({
  years,
  source,
  level,
  fromYear,
  toYear,
  onChange,
  onApply,
}: Props) {

  const minYearForSource = source === "SENTINEL" ? 2016 : undefined;
  return (
    
    <div className="bg-white border border-slate-200 rounded-2xl p-4 md:p-5 shadow-sm">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 w-full">
          <div>
            <label className="text-sm text-slate-600">Source</label>
            <select
              className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 bg-white"
              value={source}
              onChange={(e) => onChange({ source: e.target.value as ReportSource })}
            >

              <option value="SENTINEL">SENTINEL</option>
              <option value="HANSEN">HANSEN</option>
            </select>
          </div>

          <div>
            <label className="text-sm text-slate-600">Level</label>
            <select
              className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 bg-white"
              value={level}
              onChange={(e) => onChange({ level: e.target.value as ReportLevel })}
            >
              <option value="COUNTY">COUNTY</option>
              <option value="REGION">REGION</option>
              {/* <option value="NATIONAL">NATIONAL</option> */}
            </select>
          </div>

          <div>
            <label className="text-sm text-slate-600">From</label>
            <select
              className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 bg-white"
              value={fromYear}
              onChange={(e) => onChange({ fromYear: Number(e.target.value) })}
            >
              {/* {years.map((y) => (
                <option key={y} value={y}>{y}</option>
              ))} */}

              {years
                .filter(y => !minYearForSource || y >= minYearForSource)
                .map(y => (
                  <option key={y} value={y}>{y}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="text-sm text-slate-600">To</label>
            <select
              className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 bg-white"
              value={toYear}
              onChange={(e) => onChange({ toYear: Number(e.target.value) })}
            >
              {years.map((y) => (
                <option key={y} value={y}>{y}</option>
              ))}
            </select>
          </div>
        </div>

        <button
          onClick={onApply}
          className="shrink-0 rounded-xl bg-emerald-600 text-white px-5 py-2 font-medium hover:bg-emerald-700"
        >
          Apply
        </button>
      </div>
    </div>
  );
}
