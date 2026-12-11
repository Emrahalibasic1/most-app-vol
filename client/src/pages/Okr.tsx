import { useState } from "react";
import type { Objective } from "../types/okr";
import { INITIAL_OBJECTIVES } from "../data/mockOkr";
import OkrSummary from "../components/okr/OkrSummary";
import ObjectiveCard from "../components/okr/ObjectiveCard";
import CheckInPanel from "../components/okr/CheckInPanel";
import type { CheckInInput } from "../components/okr/CheckInPanel";

type Tab = "all" | "org" | "team" | "archived";

const TABS: { id: Tab; label: string }[] = [
  { id: "all", label: "Svi ciljevi" },
  { id: "org", label: "Organizacijski nivo" },
  { id: "team", label: "Timski ciljevi" },
  { id: "archived", label: "Arhivirani OKR" },
];

function matches(o: Objective, tab: Tab): boolean {
  if (tab === "archived") return o.archived;
  if (o.archived) return false;
  if (tab === "all") return true;
  return o.scope === tab;
}

function Okr() {
  const [objectives, setObjectives] = useState<Objective[]>(INITIAL_OBJECTIVES);
  const [tab, setTab] = useState<Tab>("all");
  const [target, setTarget] = useState<{ objectiveId: string; krId: string } | null>(null);

  const active = objectives.filter((o) => !o.archived);
  const visible = objectives.filter((o) => matches(o, tab));

  const targetObjective = target ? objectives.find((o) => o.id === target.objectiveId) : undefined;
  const targetKr = targetObjective?.keyResults.find((k) => k.id === target?.krId);

  function handleSave(krId: string, input: CheckInInput) {
    const date = new Date().toISOString();
    setObjectives((prev) =>
      prev.map((o) => ({
        ...o,
        keyResults: o.keyResults.map((k) =>
          k.id === krId
            ? {
                ...k,
                current: input.value,
                confidence: input.confidence,
                checkIns: [
                  ...k.checkIns,
                  { id: `ci-${Date.now()}`, date, value: input.value, confidence: input.confidence, comment: input.comment },
                ],
              }
            : k,
        ),
      })),
    );
    setTarget(null);
  }

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-100">Strateški OKR ciljevi</h1>
      <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
        Praćenje organizacijskih i timskih ciljeva po kvartalima, povezanih zadataka i sedmičnih check-inova.
      </p>

      <div className="mt-6">
        <OkrSummary objectives={active} />
      </div>

      <div role="tablist" className="mt-6 flex flex-wrap gap-2">
        {TABS.map((t) => {
          const count = objectives.filter((o) => matches(o, t.id)).length;
          const selected = tab === t.id;
          return (
            <button
              key={t.id}
              role="tab"
              aria-selected={selected}
              onClick={() => setTab(t.id)}
              className={`rounded-full px-4 py-1.5 text-sm font-semibold transition ${
                selected
                  ? "bg-blue-700 text-white"
                  : "bg-white text-slate-600 hover:bg-slate-100 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
              }`}
            >
              {t.label} ({count})
            </button>
          );
        })}
      </div>

      <div className="mt-6 space-y-6">
        {visible.length === 0 ? (
          <p className="rounded-xl border border-dashed border-slate-300 p-8 text-center text-sm text-slate-500 dark:border-slate-700">
            Nema ciljeva u ovoj kategoriji.
          </p>
        ) : (
          visible.map((o) => (
            <ObjectiveCard
              key={o.id}
              objective={o}
              onCheckIn={(objectiveId, krId) => setTarget({ objectiveId, krId })}
            />
          ))
        )}
      </div>

      {targetObjective && targetKr && (
        <CheckInPanel
          key={targetKr.id}
          objective={targetObjective}
          kr={targetKr}
          onClose={() => setTarget(null)}
          onSave={handleSave}
        />
      )}
    </div>
  );
}

export default Okr;