import type {
  ReportAccuracyResponse,
  ReportAccuracyPair,
  RiskLabel,
} from "../types";

import ReportAccuracyByYear from "./reportAccuracyByYear";

interface ReportAccuracyProps {
  data: ReportAccuracyResponse | null;
  loading: boolean;
  error: string | null;
}

const LABELS: RiskLabel[] = ["LOW", "MEDIUM", "HIGH"];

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

function formatRatio(value?: number | null, digits = 3) {
  if (value === null || value === undefined || Number.isNaN(value)) return "—";
  return value.toFixed(digits);
}

function SignedValue({ value }: { value?: number | null }) {
  if (value === null || value === undefined || Number.isNaN(value)) {
    return <span>—</span>;
  }

  const isNegative = value < 0;
  return (
    <span className={isNegative ? "text-rose-600" : "text-emerald-700"}>
      {isNegative ? "" : "+"}
      {formatNumber(value, 2)}
    </span>
  );
}

function MetricCard({
  label,
  value,
  helper,
}: {
  label: string;
  value: React.ReactNode;
  helper?: string;
}) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
      <div className="text-xs font-medium uppercase tracking-wide text-slate-500">
        {label}
      </div>
      <div className="mt-2 text-2xl font-semibold text-slate-900">{value}</div>
      {helper ? <div className="mt-1 text-xs text-slate-500">{helper}</div> : null}
    </div>
  );
}

function TopErrorsTable({ rows }: { rows: ReportAccuracyPair[] }) {
  if (!rows.length) {
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-4 text-slate-500 shadow-sm">
        No high-error areas found for the selected filters.
      </div>
    );
  }

  return (
    <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm">
      <div className="border-b border-slate-200 px-4 py-3">
        <h3 className="text-lg font-semibold text-slate-900">Top mismatches</h3>
        <p className="text-sm text-slate-500">
          Areas with the largest absolute difference in deforestation loss.
        </p>
      </div>

      <table className="min-w-full text-sm">
        <thead className="bg-slate-50 text-slate-600">
          <tr>
            <th className="px-4 py-3 text-left">Area</th>
            <th className="px-4 py-3 text-right">Reference (ha)</th>
            <th className="px-4 py-3 text-right">Selected source (ha)</th>
            <th className="px-4 py-3 text-right">Abs error (ha)</th>
            <th className="px-4 py-3 text-right">% error</th>
            <th className="px-4 py-3 text-center">Actual class</th>
            <th className="px-4 py-3 text-center">Predicted class</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={`${row.areaId}-${row.areaName}`} className="border-t border-slate-100">
              <td className="px-4 py-3 font-medium text-slate-800">{row.areaName}</td>
              <td className="px-4 py-3 text-right">{formatNumber(row.actualLoss, 2)}</td>
              <td className="px-4 py-3 text-right">{formatNumber(row.predictedLoss, 2)}</td>
              <td className="px-4 py-3 text-right">{formatNumber(row.absError, 2)}</td>
              <td className="px-4 py-3 text-right">
                {row.pctError === null ? "—" : formatPercent(Math.abs(row.pctError), 2)}
              </td>
              <td className="px-4 py-3 text-center">{row.actualClass}</td>
              <td className="px-4 py-3 text-center">{row.predictedClass}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function ReportAccuracy({
  data,
  loading,
  error,
}: ReportAccuracyProps) {
  if (loading) {
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <h2 className="text-lg font-semibold text-slate-900">Accuracy & Confusion Matrix</h2>
        <p className="mt-2 text-sm text-slate-500">Loading accuracy metrics…</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-2xl border border-rose-200 bg-white p-4 text-rose-700 shadow-sm">
        {error}
      </div>
    );
  }

  if (!data || !data.regression || !data.classification) {
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <h2 className="text-lg font-semibold text-slate-900">Accuracy & Confusion Matrix</h2>
        <p className="mt-2 text-sm text-slate-500">
          {data?.message || "No accuracy metrics available for the selected filters."}
        </p>
      </div>
    );
  }

  const { regression, classification, filters, summary, topErrors } = data;

  return (
    <section className="space-y-6">
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="flex flex-col gap-2 md:flex-row md:items-start md:justify-between">
          <div>
            <h2 className="text-lg font-semibold text-slate-900">
              Accuracy & Confusion Matrix
            </h2>
            <p className="text-sm text-slate-500">
              Evaluating <span className="font-medium">{filters.source}</span> against{" "}
              <span className="font-medium">{filters.referenceSource}</span> for{" "}
              <span className="font-medium">{filters.level}</span> totals from{" "}
              <span className="font-medium">{filters.from}</span> to{" "}
              <span className="font-medium">{filters.to}</span>.
            </p>
          </div>

          <div className="text-sm text-slate-500">
            Areas compared: <span className="font-semibold text-slate-800">{summary.areaCount}</span>
          </div>
        </div>

        {summary.note ? (
          <div className="mt-4 rounded-xl border border-emerald-100 bg-emerald-50 px-4 py-3 text-sm text-emerald-800">
            {summary.note}
          </div>
        ) : null}
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <MetricCard label="MAE (ha)" value={formatNumber(regression.mae, 2)} />
        <MetricCard label="RMSE (ha)" value={formatNumber(regression.rmse, 2)} />
        <MetricCard label="MAPE" value={formatPercent(regression.mape, 2)} />
        <MetricCard label="R²" value={formatRatio(regression.r2, 4)} />
        <MetricCard label="Bias (ha)" value={<SignedValue value={regression.bias} />} />
        <MetricCard
          label="Within 10%"
          value={formatPercent(regression.within10pctRate, 2)}
          helper={`${regression.within10pctCount} of ${regression.sampleSize} areas`}
        />
        <MetricCard
          label="Within 20%"
          value={formatPercent(regression.within20pctRate, 2)}
          helper={`${regression.within20pctCount} of ${regression.sampleSize} areas`}
        />
        <MetricCard
          label="Classification Accuracy"
          value={formatPercent(classification.accuracy * 100, 2)}
          helper="From LOW / MEDIUM / HIGH risk classes"
        />
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.3fr_0.9fr]">
        <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="border-b border-slate-200 px-4 py-3">
            <h3 className="text-lg font-semibold text-slate-900">Confusion Matrix</h3>
            <p className="text-sm text-slate-500">
              Rows are actual/reference classes. Columns are selected source classes.
            </p>
          </div>

          <table className="min-w-full text-sm">
            <thead className="bg-slate-50 text-slate-600">
              <tr>
                <th className="px-4 py-3 text-left">Actual \\ Predicted</th>
                {LABELS.map((label) => (
                  <th key={label} className="px-4 py-3 text-center">
                    {label}
                  </th>
                ))}
                <th className="px-4 py-3 text-center">Total</th>
              </tr>
            </thead>
            <tbody>
              {classification.rows.map((row) => (
                <tr key={row.actual} className="border-t border-slate-100">
                  <td className="px-4 py-3 font-medium text-slate-800">{row.actual}</td>
                  <td className="px-4 py-3 text-center">{row.LOW}</td>
                  <td className="px-4 py-3 text-center">{row.MEDIUM}</td>
                  <td className="px-4 py-3 text-center">{row.HIGH}</td>
                  <td className="px-4 py-3 text-center font-semibold text-slate-700">
                    {row.total}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <h3 className="text-lg font-semibold text-slate-900">Class summary</h3>

          <div className="mt-4 space-y-3">
            <div className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3">
              <div className="text-sm text-slate-500">Macro Precision</div>
              <div className="mt-1 text-xl font-semibold text-slate-900">
                {formatRatio(classification.macroPrecision, 3)}
              </div>
            </div>

            <div className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3">
              <div className="text-sm text-slate-500">Macro Recall</div>
              <div className="mt-1 text-xl font-semibold text-slate-900">
                {formatRatio(classification.macroRecall, 3)}
              </div>
            </div>

            <div className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3">
              <div className="text-sm text-slate-500">Macro F1</div>
              <div className="mt-1 text-xl font-semibold text-slate-900">
                {formatRatio(classification.macroF1, 3)}
              </div>
            </div>
          </div>

          <div className="mt-5 rounded-xl border border-slate-200 bg-white">
            <div className="border-b border-slate-200 px-4 py-3 text-sm font-semibold text-slate-800">
              Thresholds used
            </div>
            <div className="space-y-2 px-4 py-3 text-sm text-slate-600">
              <div>LOW ≤ {formatNumber(classification.thresholds.lowMax, 2)} ha</div>
              <div>
                MEDIUM ≤ {formatNumber(classification.thresholds.mediumMax, 2)} ha
              </div>
              <div>HIGH &gt; {formatNumber(classification.thresholds.mediumMax, 2)} ha</div>
            </div>
          </div>
        </div>
      </div>

      <ReportAccuracyByYear rows={data.byYear ?? []} />

      <TopErrorsTable rows={topErrors} />
    </section>
  );
}