import { BookOpen, KeyRound, LogOut, ShieldCheck, Smartphone } from "lucide-react";
import { CURRENT_USER } from "../../data/mockSettings";
import { TEAMS } from "../../types/task";
import { formatDate } from "../../lib/formatDate";
import { useToast } from "../toast/ToastContext";
import ProgressBar from "../okr/ProgressBar";

type Props = {
  fullName: string;
};

const NEEDS_BACKEND = "Ova opcija postaje dostupna nakon povezivanja s backendom.";

function ProfileAside({ fullName }: Props) {
  const toast = useToast();
  const u = CURRENT_USER;
  const card = "rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-700 dark:bg-slate-900";

  return (
    <div className="space-y-6">
      <section className={card}>
        <div className="flex items-center justify-between">
          <p className="text-xs font-bold uppercase tracking-wide text-slate-500">Status korisnika</p>
          <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-xs font-bold text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">
            ● Aktivan račun
          </span>
        </div>

        <div className="mt-4 flex items-center gap-3">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-blue-700 text-lg font-bold text-white">
            {u.initials}
          </div>
          <div>
            <p className="font-bold text-slate-900 dark:text-slate-100">{fullName || "—"}</p>
            <p className="text-sm font-semibold text-blue-700 dark:text-blue-400">{u.shortRole}</p>
            <p className="text-xs text-slate-500">Članica od: {formatDate(u.memberSince)}</p>
          </div>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-3">
          <div className="rounded-xl bg-blue-50 p-3 dark:bg-slate-800">
            <p className="text-2xl font-bold text-blue-700 dark:text-blue-400">{u.tasksDone}</p>
            <p className="text-xs text-slate-600 dark:text-slate-400">Riješenih zadataka</p>
          </div>
          <div className="rounded-xl bg-blue-50 p-3 dark:bg-slate-800">
            <p className="text-2xl font-bold text-blue-700 dark:text-blue-400">{u.coordinatedTeams}</p>
            <p className="text-xs text-slate-600 dark:text-slate-400">Koordinisanih timova</p>
          </div>
        </div>

        <div className="mt-4">
          <div className="mb-1 flex justify-between text-xs">
            <span className="text-slate-600 dark:text-slate-400">Ispunjeni OKR ciljevi (Q2)</span>
            <span className="font-bold">{u.okrFulfilled}%</span>
          </div>
          <ProgressBar value={u.okrFulfilled} barClass="bg-emerald-600" label="Ispunjeni OKR ciljevi" />
        </div>

        <div id="uloge" className="mt-4 scroll-mt-24">
          <p className="mb-2 text-xs font-bold uppercase tracking-wide text-slate-500">Pristup timovima</p>
          <div className="flex flex-wrap gap-2">
            {u.teamAccess.map((t) => (
              <span key={t.teamId} className={`rounded-full px-2.5 py-1 text-xs font-semibold ${TEAMS[t.teamId].badgeClass}`}>
                {TEAMS[t.teamId].label} ({t.count})
              </span>
            ))}
          </div>
        </div>
      </section>

      <section id="sigurnost" className={`${card} scroll-mt-24`}>
        <h2 className="flex items-center gap-2 font-bold text-slate-900 dark:text-slate-100">
          <ShieldCheck size={18} className="text-emerald-600" /> Sigurnost i račun
          <span className="ml-auto rounded-full bg-emerald-100 px-2 py-0.5 text-xs font-bold text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">
            2FA aktivno
          </span>
        </h2>

        <div className="mt-4 flex items-center gap-3 rounded-xl bg-blue-50 p-3 dark:bg-slate-800">
          <Smartphone size={18} className="text-blue-700" />
          <div className="min-w-0 flex-1">
            <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">{u.security.twoFactorApp}</p>
            <p className="text-xs text-slate-500">{u.security.twoFactorHint}</p>
          </div>
          <button
            type="button"
            onClick={() => toast(NEEDS_BACKEND, "info")}
            className="text-xs font-bold text-blue-700 hover:underline dark:text-blue-400"
          >
            Konfiguriši
          </button>
        </div>

        <div className="mt-3 rounded-xl bg-blue-50 p-3 text-xs dark:bg-slate-800">
          <p className="text-slate-500">Zadnja zabilježena prijava</p>
          <p className="mt-1 font-semibold text-slate-900 dark:text-slate-100">{u.security.lastLogin}</p>
          <p className="text-slate-500">{u.security.lastLoginDevice}</p>
        </div>

        <button
          type="button"
          onClick={() => toast(NEEDS_BACKEND, "info")}
          className="mt-4 flex w-full items-center justify-center gap-2 rounded-lg bg-blue-50 px-4 py-2.5 text-sm font-semibold text-slate-800 hover:bg-blue-100 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700"
        >
          <KeyRound size={16} /> Promijeni lozinku
        </button>
        <button
          type="button"
          onClick={() => toast(NEEDS_BACKEND, "info")}
          className="mt-2 flex w-full items-center justify-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold text-red-600 hover:bg-red-50 dark:hover:bg-red-950/30"
        >
          <LogOut size={16} /> Odjavi sa svih drugih uređaja
        </button>
      </section>

      <section className="rounded-2xl bg-blue-50 p-5 dark:bg-slate-800">
        <h2 className="flex items-center gap-2 font-bold text-blue-800 dark:text-blue-300">
          <BookOpen size={18} /> Priručnik za koordinatore
        </h2>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
          Proučite smjernice za efikasno vođenje volonterskog ciklusa, raspodjelu OKR-ova i automatsko izvještavanje donatorima.
        </p>
        <button
          type="button"
          onClick={() => toast("Baza znanja trenutno nije dostupna.", "info")}
          className="mt-3 text-sm font-bold text-blue-700 hover:underline dark:text-blue-400"
        >
          Otvori bazu znanja →
        </button>
      </section>
    </div>
  );
}

export default ProfileAside;