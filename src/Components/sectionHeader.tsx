import React from "react";

type Props = {
  title: string;
  subtitle?: string;
  actionLabel?: string;
  onAction?: () => void;
  actionHref?: string;
};

const SectionHeader: React.FC<Props> = ({
  title,
  subtitle,
  actionLabel,
  onAction,
  actionHref,
}) => {
  const action = actionHref ? (
    <a
      href={actionHref}
      className="text-xs rounded-full border border-slate-300 px-3 py-1 text-slate-700 hover:bg-emerald-50 hover:border-emerald-300 hover:text-emerald-700 transition-colors"
    >
      {actionLabel}
    </a>
  ) : onAction ? (
    <button
      type="button"
      onClick={onAction}
      className="text-xs rounded-full border border-slate-300 px-3 py-1 text-slate-700 hover:bg-emerald-50 hover:border-emerald-300 hover:text-emerald-700 transition-colors"
    >
      {actionLabel}
    </button>
  ) : null;

  return (
    <div className="flex items-start justify-between gap-3">
      <div>
        <h2 className="text-lg font-semibold text-slate-900">{title}</h2>
        {subtitle && <p className="mt-1 text-sm text-slate-600 max-w-2xl">{subtitle}</p>}
      </div>
      {actionLabel && action}
    </div>
  );
};

export default SectionHeader;
