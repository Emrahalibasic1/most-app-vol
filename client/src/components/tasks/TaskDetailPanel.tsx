import { useEffect } from "react";
import { BadgeCheck, CalendarDays, ExternalLink, MessageSquare, Paperclip, Target, Timer, X } from "lucide-react";
import type { Member, Task, TaskStatus } from "../../types/task";
import { COLUMNS, PRIORITIES, TEAMS } from "../../types/task";
import { formatDate } from "../../lib/formatDate";

type Props = {
  task: Task;
  assignee?: Member;
  onClose: () => void;
  onStatusChange: (id: string, status: TaskStatus) => void;
  closeOnEscape?: boolean;
};

function TaskDetailPanel({ task, assignee, onClose, onStatusChange, closeOnEscape = true }: Props) {
  const team = TEAMS[task.team];
  const priority = PRIORITIES[task.priority];

  useEffect(() => {
    if (!closeOnEscape) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose, closeOnEscape]);

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div className="absolute inset-0 bg-slate-900/40" onClick={onClose} />
      <aside
        role="dialog"
        aria-modal="true"
        aria-label={`Detalji zadatka ${task.title}`}
        className="relative flex h-full w-full max-w-lg flex-col overflow-y-auto bg-white shadow-2xl dark:bg-slate-900"
      >
        <header className="flex items-start justify-between gap-4 border-b border-slate-200 p-6 dark:border-slate-700">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className={`rounded-md px-2 py-0.5 text-xs font-semibold ${team.badgeClass}`}>{team.label}</span>
              <span
                className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-semibold ${priority.pillClass}`}
              >
                <span className={`h-1.5 w-1.5 rounded-full ${priority.dotClass}`} />
                {priority.label}
              </span>
              <span className="font-mono text-[11px] font-bold text-slate-500">#{task.id.toUpperCase()}</span>
            </div>
            <h2 className="mt-3 text-xl font-bold text-slate-900 dark:text-slate-100">{task.title}</h2>
          </div>
          <button
            onClick={onClose}
            aria-label="Zatvori"
            className="rounded-lg p-1 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            <X size={20} />
          </button>
        </header>

        <div className="space-y-6 p-6">
          <section>
            <h3 className="mb-2 text-xs font-bold uppercase tracking-wide text-slate-500">Status</h3>
            <div className="grid grid-cols-2 gap-2">
              {COLUMNS.map((col) => {
                const active = col.status === task.status;
                return (
                  <button
                    key={col.status}
                    onClick={() => !active && onStatusChange(task.id, col.status)}
                    aria-pressed={active}
                    className={`flex items-center gap-2 rounded-lg border px-3 py-2 text-sm font-semibold transition ${
                      active
                        ? "border-blue-600 bg-blue-50 text-blue-700 dark:bg-blue-950 dark:text-blue-300"
                        : "border-slate-200 text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
                    }`}
                  >
                    <span className={`h-2.5 w-2.5 rounded-full ${col.dotClass}`} />
                    {col.label}
                  </button>
                );
              })}
            </div>
          </section>

          <section>
            <h3 className="mb-2 text-xs font-bold uppercase tracking-wide text-slate-500">Opis</h3>
            <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">{task.description}</p>
          </section>

          <section className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <h3 className="mb-1 text-xs font-bold uppercase tracking-wide text-slate-500">Zaduženo</h3>
              {assignee ? (
                <div className="flex items-center gap-2">
                  <div
                    className={`flex h-7 w-7 items-center justify-center rounded-full text-[11px] font-bold ${assignee.avatarClass}`}
                  >
                    {assignee.initials}
                  </div>
                  <span className="font-medium text-slate-800 dark:text-slate-200">{assignee.name}</span>
                </div>
              ) : (
                <span className="text-slate-500">Nije dodijeljeno</span>
              )}
            </div>
            <div>
              <h3 className="mb-1 text-xs font-bold uppercase tracking-wide text-slate-500">Rok</h3>
              <div className="flex items-center gap-2 font-medium text-slate-800 dark:text-slate-200">
                <CalendarDays size={16} className="text-slate-500" />
                {formatDate(task.dueDate)}
              </div>
            </div>
          </section>

          {task.keyResult && (
            <section>
              <h3 className="mb-2 text-xs font-bold uppercase tracking-wide text-slate-500">Povezani ključni rezultat</h3>
              <div className="flex items-center gap-3 rounded-xl bg-blue-50 p-3 text-sm font-semibold text-blue-800 dark:bg-slate-800 dark:text-blue-300">
                <Target size={18} />
                {task.keyResult}
              </div>
            </section>
          )}

          {task.completion && (
            <section className="rounded-xl border border-emerald-200 bg-emerald-50 p-4 dark:border-emerald-900 dark:bg-emerald-950/40">
              <h3 className="mb-2 flex items-center gap-2 text-sm font-bold text-emerald-800 dark:text-emerald-300">
                <BadgeCheck size={18} /> Završni osvrt
              </h3>
              <p className="text-sm leading-relaxed text-slate-800 dark:text-slate-200">{task.completion.summary}</p>
              <div className="mt-3 flex flex-wrap items-center gap-4 text-xs text-slate-600 dark:text-slate-400">
                {task.completion.hours !== undefined && (
                  <span className="flex items-center gap-1">
                    <Timer size={14} /> {task.completion.hours} h
                  </span>
                )}
                {task.completion.proofUrl && (
                  <a
                    href={task.completion.proofUrl}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="flex items-center gap-1 font-semibold text-blue-700 hover:underline dark:text-blue-400"
                  >
                    <ExternalLink size={14} /> Dokaz rada
                  </a>
                )}
                <span>Završeno {formatDate(task.completion.completedAt)}</span>
              </div>
            </section>
          )}

          <section className="flex gap-4 text-sm text-slate-500">
            <span className="flex items-center gap-1">
              <MessageSquare size={16} /> {task.comments} komentara
            </span>
            <span className="flex items-center gap-1">
              <Paperclip size={16} /> {task.attachments} priloga
            </span>
          </section>
        </div>
      </aside>
    </div>
  );
}

export default TaskDetailPanel;