import { useEffect, useRef, useState } from "react";
import { Info, TrendingUp, X } from "lucide-react";
import type { CheckIn, Confidence, Objective, OkrKeyResult } from "../../types/okr";
import { CONFIDENCE, MIN_CHECKIN_COMMENT, formatValue, krProgress } from "../../types/okr";
import { INITIAL_TASKS } from "../../data/mockTasks";
import { formatDate } from "../../lib/formatDate";
import ProgressBar from "./ProgressBar";

export type CheckInInput = {
  value: number;
  confidence: Confidence;
  comment: string;
};

type Props = {
  objective: Objective;
  kr: OkrKeyResult;
  onClose: () => void;
  onSave: (krId: string, input: CheckInInput) => void;
};

const OPTIONS: Confidence[] = ["on_track", "at_risk", "critical"];

function CheckInPanel({ objective, kr, onClose, onSave }: Props) {
  const [value, setValue] = useState(String(kr.current));
  const [confidence, setConfidence] = useState<Confidence>(kr.confidence);
  const [comment, setComment] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    inputRef.current?.focus();
    inputRef.current?.select();
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  const valueNum = value.trim() === "" ? NaN : Number(value);
  const valueOk = Number.isFinite(valueNum);
  const commentTrimmed = comment.trim();
  const commentOk = commentTrimmed.length >= MIN_CHECKIN_COMMENT;

  const previewProgress = valueOk ? krProgress({ start: kr.start, target: kr.target, current: valueNum }) : krProgress(kr);
  const linkedTasks = INITIAL_TASKS.filter((t) => kr.linkedTaskIds.includes(t.id));
  const history: CheckIn[] = [...kr.checkIns].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 3);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitted(true);
    if (!valueOk || !commentOk) return;
    onSave(kr.id, { value: valueNum, confidence, comment: commentTrimmed });
  }

  const inputBase =
    "w-full rounded-lg border bg-blue-50/60 px-3 py-2 text-sm focus:outline-2 focus:outline-blue-500 dark:bg-slate-800 dark:text-slate-100";

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div className="absolute inset-0 bg-slate-900/40" onClick={onClose} />
      <form
        onSubmit={handleSubmit}
        role="dialog"
        aria-modal="true"
        aria-label={`Sedmični check-in ${kr.code}`}
        className="relative flex h-full w-full max-w-xl flex-col bg-white shadow-2xl dark:bg-slate-900"
      >
        <header className="flex items-start justify-between gap-4 border-b border-slate-200 p-6 dark:border-slate-700">
          <div className="min-w-0">
            <p className="text-xs font-bold uppercase tracking-wide text-blue-700 dark:text-blue-400">
              {kr.code} · Sedmični check-in
            </p>
            <h2 className="mt-1 text-lg font-bold text-slate-900 dark:text-slate-100">{kr.title}</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Zatvori"
            className="rounded-lg p-1 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            <X size={20} />
          </button>
        </header>

        <div className="flex-1 space-y-6 overflow-y-auto p-6">
          <div className="flex gap-2 rounded-lg bg-blue-50 p-3 text-sm text-slate-700 dark:bg-slate-800 dark:text-slate-300">
            <Info size={16} className="mt-0.5 shrink-0 text-blue-600" />
            <p>
              <strong>{objective.code}:</strong> {objective.title}. Početna vrijednost je{" "}
              <strong>{formatValue(kr.start, kr.unit)}</strong>, krajnji cilj{" "}
              <strong>{formatValue(kr.target, kr.unit)}</strong>.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-xl border border-slate-200 p-4 dark:border-slate-700">
              <label htmlFor="kr-value" className="text-xs font-bold uppercase tracking-wide text-slate-500">
                Nova trenutna vrijednost
              </label>
              <div className="mt-2 flex items-center gap-2">
                <input
                  id="kr-value"
                  ref={inputRef}
                  type="number"
                  step="any"
                  value={value}
                  onChange={(e) => setValue(e.target.value)}
                  aria-invalid={submitted && !valueOk}
                  className={`${inputBase} ${submitted && !valueOk ? "border-red-500" : "border-transparent dark:border-slate-700"}`}
                />
                <span className="text-sm text-slate-500">{kr.unit}</span>
              </div>
              <p className="mt-1 text-xs text-slate-500">prethodno: {formatValue(kr.current, kr.unit)}</p>
              {submitted && !valueOk && <p className="mt-1 text-xs text-red-600">Unesi ispravan broj.</p>}
            </div>

            <div className="rounded-xl border border-slate-200 p-4 dark:border-slate-700">
              <p className="flex items-center gap-1 text-xs font-bold uppercase tracking-wide text-slate-500">
                <TrendingUp size={14} /> Automatski napredak
              </p>
              <p className="mt-2 text-3xl font-bold text-emerald-700 dark:text-emerald-400">{previewProgress}%</p>
              <div className="mt-2">
                <ProgressBar value={previewProgress} barClass="bg-emerald-600" label="Napredak nakon check-ina" />
              </div>
            </div>
          </div>

          <fieldset>
            <legend className="mb-2 text-sm font-semibold text-slate-800 dark:text-slate-200">
              Status samoprocjene (Confidence Score)
            </legend>
            <div className="grid gap-2 sm:grid-cols-3">
              {OPTIONS.map((opt) => {
                const c = CONFIDENCE[opt];
                const active = confidence === opt;
                return (
                  <label
                    key={opt}
                    className={`flex cursor-pointer items-start gap-2 rounded-lg border p-3 text-sm ${
                      active
                        ? "border-blue-600 bg-blue-50 dark:bg-blue-950"
                        : "border-slate-200 hover:bg-slate-50 dark:border-slate-700 dark:hover:bg-slate-800"
                    }`}
                  >
                    <input
                      type="radio"
                      name="confidence"
                      value={opt}
                      checked={active}
                      onChange={() => setConfidence(opt)}
                      className="mt-1 accent-blue-600"
                    />
                    <span>
                      <span className="flex items-center gap-1.5 font-semibold text-slate-900 dark:text-slate-100">
                        <span className={`h-2 w-2 rounded-full ${c.dotClass}`} />
                        {c.label}
                      </span>
                      <span className="text-xs text-slate-500">{c.hint}</span>
                    </span>
                  </label>
                );
              })}
            </div>
          </fieldset>

          <div>
            <div className="mb-1.5 flex items-center justify-between text-sm font-semibold text-slate-800 dark:text-slate-200">
              <label htmlFor="kr-comment">Komentar, sedmične pobjede i prepreke</label>
              <span className={`text-xs font-bold ${commentOk ? "text-emerald-600" : "text-slate-500"}`}>
                {commentTrimmed.length}/{MIN_CHECKIN_COMMENT} min.
              </span>
            </div>
            <textarea
              id="kr-comment"
              rows={5}
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="Opišite šta je završeno ove sedmice i šta blokira dalji rad."
              aria-invalid={submitted && !commentOk}
              className={`${inputBase} resize-none ${submitted && !commentOk ? "border-red-500" : "border-transparent dark:border-slate-700"}`}
            />
            {submitted && !commentOk && (
              <p className="mt-1 text-xs text-red-600">Komentar mora imati najmanje {MIN_CHECKIN_COMMENT} karaktera.</p>
            )}
          </div>

          {linkedTasks.length > 0 && (
            <section>
              <h3 className="mb-2 text-sm font-semibold text-slate-800 dark:text-slate-200">Povezani zadaci</h3>
              <ul className="space-y-2">
                {linkedTasks.map((t) => (
                  <li
                    key={t.id}
                    className="rounded-lg border border-slate-200 px-3 py-2 text-sm dark:border-slate-700"
                  >
                    <span className="mr-2 font-mono text-xs font-bold text-slate-500">#{t.id.toUpperCase()}</span>
                    {t.title}
                  </li>
                ))}
              </ul>
            </section>
          )}

          {history.length > 0 && (
            <section>
              <h3 className="mb-2 text-sm font-semibold text-slate-800 dark:text-slate-200">Raniji check-inovi</h3>
              <ul className="space-y-2">
                {history.map((h) => (
                  <li key={h.id} className="rounded-lg bg-slate-50 px-3 py-2 text-xs dark:bg-slate-800">
                    <span className="font-bold">{formatDate(h.date)}</span> · {formatValue(h.value, kr.unit)} ·{" "}
                    {CONFIDENCE[h.confidence].label}
                    <p className="mt-0.5 text-slate-600 dark:text-slate-400">{h.comment}</p>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>

        <footer className="flex justify-end gap-3 border-t border-slate-200 bg-slate-50 px-6 py-4 dark:border-slate-700 dark:bg-slate-800/50">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg bg-white px-4 py-2 text-sm font-semibold text-slate-700 shadow-sm hover:bg-slate-100 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
          >
            Otkaži
          </button>
          <button
            type="submit"
            className="rounded-lg bg-blue-700 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-blue-800"
          >
            Sačuvaj i objavi check-in
          </button>
        </footer>
      </form>
    </div>
  );
}

export default CheckInPanel;