import { ReportsApi } from "../../../apiServices/reportsApi";
import toast from "react-hot-toast";
import { enforceSourceRules } from "../Utils/enforceSourceRules";


type Props = {
  disabled?: boolean;
  params: Record<string, any>;
};

export default function ReportDownloads({ disabled, params }: Props) {
  
  const download = (format: "pdf" | "csv" | "json") => {
    try {
    enforceSourceRules(
      params.source,
      params.startYear ?? params.year!,
      params.endYear ?? params.year!
    );

    const url = ReportsApi.downloadUrl({ ...(params as any), format }); // cleam to use type param 
    window.open(url, "_blank");
    } catch (err: any) {
    toast.error(err.message);
  }
  };

  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm flex flex-col md:flex-row md:items-center md:justify-between gap-3">
      <div>
        <p className="font-semibold text-slate-900">Download</p>
        <p className="text-sm text-slate-500">Export this report in your preferred format.</p>
      </div>

      <div className="flex gap-2">
        <button
          disabled={disabled}
          onClick={() => download("pdf")}
          className="rounded-xl border border-slate-200 px-4 py-2 hover:bg-slate-50 disabled:opacity-50"
        >
          PDF
        </button>
        <button
          disabled={disabled}
          onClick={() => download("csv")}
          className="rounded-xl border border-slate-200 px-4 py-2 hover:bg-slate-50 disabled:opacity-50"
        >
          CSV
        </button>
        <button
          disabled={disabled}
          onClick={() => download("json")}
          className="rounded-xl border border-slate-200 px-4 py-2 hover:bg-slate-50 disabled:opacity-50"
        >
          JSON
        </button>
      </div>
    </div>
  );
}
