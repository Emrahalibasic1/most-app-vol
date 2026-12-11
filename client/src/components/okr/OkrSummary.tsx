import { CalendarCheck, CircleCheck, TriangleAlert, TrendingUp } from "lucide-react";
import type { Objective } from "../../types/okr";
import { krProgress } from "../../types/okr";
import { formatDate } from "../../lib/formatDate";

type Props = { objectives: Objective[] };

function OkrSummary({ objectives }: Props) {
  const krs = objectives.flatMap((o) => o.keyResults);
  const total = krs.length;
  const overall = total === 0 ? 0 : Math.round(krs.reduce((a, k) => a + krProgress(k), 0) / total);
  const onTrack = krs.filter((k) => k.confidence === "on_track").length;
  const attention = krs.filter((k) => k.confidence !== "on_track");
  const lastCheckIn = krs
    .flatMap((k) => k.checkIns)
    .map((c) => c.date)
    .sort()
    .at(-1);

  const card =
    "flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-700 dark:bg-slate-800";
  const label = "text-xs font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400";

  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      <div className={card}>
        <div>
          <p className={label}>Ukupan OKR progres</p>
          <p className="mt-1 text-3xl font-bold text-blue-700 dark:text-blue-400">{overall}%</p>
          <p className="text-xs text-slate-500">prosjek svih ključnih rezultata</p>
        </div>
        <TrendingUp className="text-blue-600" />
      </div>

      <div className={card}>
        <div>
          <p className={label}>Na dobrom putu</p>
          <p className="mt-1 text-3xl font-bold">
            {onTrack} <span className="text-sm font-medium text-slate-500">od {total} KR-ova</span>
          </p>
        </div>
        <CircleCheck className="text-emerald-600" />
      </div>

      <div className={card}>
        <div>
          <p className={label}>Potrebna pažnja</p>
          <p className="mt-1 text-3xl font-bold text-amber-600">{attention.length}</p>
          <p className="text-xs text-slate-500">
            {attention.length > 0 ? attention.map((k) => k.code).join(", ") : "Sve je na putu"}
          </p>
        </div>
        <TriangleAlert className="text-amber-500" />
      </div>

      <div className={card}>
        <div>
          <p className={label}>Zadnji check-in</p>
          <p className="mt-1 text-lg font-bold">{lastCheckIn ? formatDate(lastCheckIn) : "Još nema"}</p>
        </div>
        <CalendarCheck className="text-purple-600" />
      </div>
    </div>
  );
}

export default OkrSummary;