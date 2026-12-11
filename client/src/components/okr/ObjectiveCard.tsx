import { useState } from "react";
import { ChevronDown, ChevronRight, Users } from "lucide-react";
import type { Objective } from "../../types/okr";
import { objectiveProgress } from "../../types/okr";
import { TEAMS } from "../../types/task";
import KeyResultRow from "./KeyResultRow";
import ProgressBar from "./ProgressBar";

type Props = {
  objective: Objective;
  onCheckIn: (objectiveId: string, krId: string) => void;
};

function ObjectiveCard({ objective, onCheckIn }: Props) {
  const [open, setOpen] = useState(true);
  const progress = objectiveProgress(objective);
  const team = objective.team ? TEAMS[objective.team] : undefined;

  return (
    <section className="rounded-2xl border border-slate-200 bg-slate-50 p-5 dark:border-slate-700 dark:bg-slate-800/50">
      <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
        <div className="flex min-w-0 items-start gap-3">
          <button
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label={open ? "Sakrij ključne rezultate" : "Prikaži ključne rezultate"}
            className="mt-1 rounded-md p-1 text-slate-500 hover:bg-slate-200 dark:hover:bg-slate-700"
          >
            {open ? <ChevronDown size={18} /> : <ChevronRight size={18} />}
          </button>
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2 text-xs">
              {team ? (
                <span className={`rounded-md px-2 py-0.5 font-semibold ${team.badgeClass}`}>{team.label}</span>
              ) : (
                <span className="rounded-md bg-slate-800 px-2 py-0.5 font-semibold text-white dark:bg-slate-200 dark:text-slate-900">
                  Organizacijski cilj
                </span>
              )}
              <span className="rounded-md bg-slate-200 px-2 py-0.5 font-semibold text-slate-700 dark:bg-slate-700 dark:text-slate-200">
                {objective.quarter}
              </span>
              <span className="flex items-center gap-1 text-slate-500 dark:text-slate-400">
                <Users size={14} /> {objective.ownerName}
                {objective.teamsLabel && <span> · {objective.teamsLabel}</span>}
              </span>
            </div>
            <h3 className="mt-2 text-lg font-bold text-slate-900 dark:text-slate-100">
              {objective.code}: {objective.title}
            </h3>
          </div>
        </div>

        <div className="md:w-56 md:shrink-0">
          <div className="mb-1 flex items-center justify-between text-xs">
            <span className="text-slate-500 dark:text-slate-400">Ukupan napredak</span>
            <span className="font-bold text-slate-900 dark:text-slate-100">{progress}%</span>
          </div>
          <ProgressBar value={progress} label={`Napredak cilja ${objective.code}`} />
        </div>
      </div>

      {open && (
        <div className="mt-4 space-y-3">
          <p className="text-xs font-bold uppercase tracking-wide text-slate-500">Ključni rezultati (Key Results)</p>
          {objective.keyResults.map((kr) => (
            <KeyResultRow
              key={kr.id}
              kr={kr}
              readOnly={objective.archived}
              onCheckIn={(krId) => onCheckIn(objective.id, krId)}
            />
          ))}
        </div>
      )}
    </section>
  );
}

export default ObjectiveCard;