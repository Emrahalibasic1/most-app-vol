import { MessageSquarePlus } from "lucide-react";
import type { OkrKeyResult } from "../../types/okr";
import { CONFIDENCE, formatValue, krProgress } from "../../types/okr";
import ProgressBar from "./ProgressBar";

type Props = {
  kr: OkrKeyResult;
  readOnly?: boolean;
  onCheckIn: (krId: string) => void;
};

function KeyResultRow({ kr, readOnly = false, onCheckIn }: Props) {
  const progress = krProgress(kr);
  const conf = CONFIDENCE[kr.confidence];
  const achieved = progress >= 100;

  return (
    <div className="flex flex-col gap-3 rounded-xl border border-slate-200 bg-white p-4 md:flex-row md:items-center dark:border-slate-700 dark:bg-slate-900">
      <div className="min-w-0 flex-1">
        <div className="flex items-start gap-3">
          <span className="mt-0.5 shrink-0 rounded-md bg-blue-100 px-2 py-0.5 text-xs font-bold text-blue-700 dark:bg-blue-950 dark:text-blue-300">
            {kr.code}
          </span>
          <h4 className="text-sm font-semibold text-slate-900 dark:text-slate-100">{kr.title}</h4>
        </div>
        <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
          Početno: <strong>{formatValue(kr.start, kr.unit)}</strong> · Trenutno:{" "}
          <strong className="text-blue-700 dark:text-blue-400">{formatValue(kr.current, kr.unit)}</strong> · Cilj:{" "}
          <strong>{formatValue(kr.target, kr.unit)}</strong>
          {kr.note && <span> · {kr.note}</span>}
        </p>
      </div>

      <div className="flex items-center gap-4 md:w-80">
        <div className="min-w-0 flex-1">
          <div className="mb-1 flex items-center justify-between text-xs">
            <span
              className={`rounded-full px-2 py-0.5 font-semibold ${
                achieved
                  ? "bg-emerald-600 text-white"
                  : conf.badgeClass
              }`}
            >
              {achieved ? "Postignuto" : conf.label}
            </span>
            <span className="font-bold text-slate-800 dark:text-slate-200">{progress}%</span>
          </div>
          <ProgressBar value={progress} barClass={achieved ? "bg-emerald-600" : conf.barClass} label={kr.code} />
        </div>
        {!readOnly && (
          <button
            onClick={() => onCheckIn(kr.id)}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            <MessageSquarePlus size={14} /> Check-in
          </button>
        )}
      </div>
    </div>
  );
}

export default KeyResultRow;