import { useEffect, useRef, useState } from "react";
import { BadgeCheck, CircleCheck, Info, Link2, Timer, X } from "lucide-react";
import type { Task, TaskCompletion } from "../../types/task";
import { MIN_SUMMARY_LENGTH, TEAMS } from "../../types/task";

type Props = {
  task: Task;
  coordinatorName?: string;
  onCancel: () => void;
  onConfirm: (completion: TaskCompletion) => void;
};

function isValidUrl(value: string): boolean {
  try {
    const u = new URL(value);
    return u.protocol === "http:" || u.protocol === "https:";
  } catch {
    return false;
  }
}

function CompletionModal({ task, coordinatorName, onCancel, onConfirm }: Props) {
  const [summary, setSummary] = useState("");
  const [hours, setHours] = useState("");
  const [proofUrl, setProofUrl] = useState("");
  const [notify, setNotify] = useState(true);
  const [submitted, setSubmitted] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    textareaRef.current?.focus();
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onCancel();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onCancel]);

  const trimmed = summary.trim();
  const summaryOk = trimmed.length >= MIN_SUMMARY_LENGTH;
  const hoursNum = hours === "" ? undefined : Number(hours);
  const hoursOk = hoursNum === undefined || (Number.isFinite(hoursNum) && hoursNum >= 0);
  const urlOk = proofUrl.trim() === "" || isValidUrl(proofUrl.trim());

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitted(true);
    if (!summaryOk || !hoursOk || !urlOk) return;
    onConfirm({
      summary: trimmed,
      hours: hoursNum,
      proofUrl: proofUrl.trim() || undefined,
      notifyCoordinator: notify,
      completedAt: new Date().toISOString(),
    });
  }

  const inputBase =
    "w-full rounded-lg border bg-blue-50/60 px-3 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-2 focus:outline-blue-500 dark:bg-slate-800 dark:text-slate-100";
  const ok = "border-transparent dark:border-slate-700";
  const bad = "border-red-500";

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm" onClick={onCancel} />
      <form
        onSubmit={handleSubmit}
        role="dialog"
        aria-modal="true"
        aria-labelledby="completion-title"
        className="relative w-full max-w-xl overflow-hidden rounded-2xl bg-white shadow-2xl dark:bg-slate-900"
      >
        <div className="flex items-start gap-4 p-6 pb-4">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-700 text-white">
            <BadgeCheck size={24} />
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <h2 id="completion-title" className="text-lg font-bold text-slate-900 dark:text-slate-100">
                Obavezan završni osvrt
              </h2>
              <span className="rounded-md bg-slate-100 px-2 py-0.5 font-mono text-[11px] font-bold text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                #{task.id.toUpperCase()}
              </span>
            </div>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              Prije nego što zadatak „{task.title}“ prebaciš u <strong>Završeno</strong>, unesi kratak
              izvještaj o ishodu radi transparentnosti i sedmičnih izvještaja.
            </p>
          </div>
          <button
            type="button"
            onClick={onCancel}
            aria-label="Zatvori"
            className="rounded-lg p-1 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            <X size={20} />
          </button>
        </div>

        <div className="space-y-4 px-6 pb-2">
          <div>
            <div className="mb-1.5 flex items-center justify-between text-sm font-semibold text-slate-800 dark:text-slate-200">
              <label htmlFor="summary">
                Rezime realizacije i postignuti rezultati <span className="text-red-600">*</span>
              </label>
              <span
                className={`text-xs font-bold ${
                  summaryOk ? "text-emerald-600" : submitted ? "text-red-600" : "text-slate-500"
                }`}
              >
                {trimmed.length}/{MIN_SUMMARY_LENGTH} min.
              </span>
            </div>
            <textarea
              id="summary"
              ref={textareaRef}
              rows={5}
              value={summary}
              onChange={(e) => setSummary(e.target.value)}
              placeholder="Šta je urađeno i koji su rezultati?"
              aria-invalid={submitted && !summaryOk}
              className={`${inputBase} resize-none ${submitted && !summaryOk ? bad : ok}`}
            />
            {submitted && !summaryOk && (
              <p className="mt-1 text-xs text-red-600">
                Osvrt mora imati najmanje {MIN_SUMMARY_LENGTH} karaktera.
              </p>
            )}
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="hours" className="mb-1.5 block text-sm font-semibold text-slate-800 dark:text-slate-200">
                Utrošeno vrijeme (sati)
              </label>
              <div className="relative">
                <Timer size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
                <input
                  id="hours"
                  type="number"
                  min={0}
                  step="0.5"
                  value={hours}
                  onChange={(e) => setHours(e.target.value)}
                  placeholder="npr. 7"
                  className={`${inputBase} pl-9 ${submitted && !hoursOk ? bad : ok}`}
                />
              </div>
            </div>
            <div>
              <label htmlFor="proof" className="mb-1.5 block text-sm font-semibold text-slate-800 dark:text-slate-200">
                Dokaz o završenom poslu (URL)
              </label>
              <div className="relative">
                <Link2 size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
                <input
                  id="proof"
                  type="url"
                  value={proofUrl}
                  onChange={(e) => setProofUrl(e.target.value)}
                  placeholder="https://github.com/..."
                  className={`${inputBase} pl-9 ${submitted && !urlOk ? bad : ok}`}
                />
              </div>
              {submitted && !urlOk && (
                <p className="mt-1 text-xs text-red-600">Unesi ispravan link (http/https).</p>
              )}
            </div>
          </div>

          <label className="flex cursor-pointer items-center gap-2 text-sm text-slate-800 dark:text-slate-200">
            <input
              type="checkbox"
              checked={notify}
              onChange={(e) => setNotify(e.target.checked)}
              className="h-4 w-4 accent-emerald-700"
            />
            Obavijesti koordinatora tima{coordinatorName ? ` (${coordinatorName})` : ""} i uključi u timski sprint feed
          </label>

          <div className="flex gap-2 rounded-lg bg-blue-50 p-3 text-xs text-slate-600 dark:bg-slate-800 dark:text-slate-300">
            <Info size={16} className="mt-0.5 shrink-0 text-blue-600" />
            <p>
              Ovaj osvrt će se trajno sačuvati na kartici zadatka i automatski pridružiti sedmičnom izvještaju tima{" "}
              <strong>{TEAMS[task.team].label}</strong>.
            </p>
          </div>
        </div>

        <div className="mt-4 flex justify-end gap-3 bg-slate-50 px-6 py-4 dark:bg-slate-800/50">
          <button
            type="button"
            onClick={onCancel}
            className="rounded-lg bg-white px-4 py-2 text-sm font-semibold text-slate-700 shadow-sm hover:bg-slate-100 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
          >
            Odustani
          </button>
          <button
            type="submit"
            className="inline-flex items-center gap-2 rounded-lg bg-emerald-700 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-emerald-800"
          >
            <CircleCheck size={16} /> Potvrdi i označi kao Završeno
          </button>
        </div>
      </form>
    </div>
  );
}

export default CompletionModal;