import { Monitor, Moon, Sun } from "lucide-react";
import type { ThemeMode } from "../../lib/theme";
import type { AppearanceData } from "../../types/settings";
import SectionCard from "./SectionCard";
import Toggle from "./Toggle";

type Props = {
  mode: ThemeMode;
  onMode: (mode: ThemeMode) => void;
  appearance: AppearanceData;
  onAppearance: (patch: Partial<AppearanceData>) => void;
};

const THEMES: { id: ThemeMode; label: string; description: string; icon: typeof Sun }[] = [
  { id: "light", label: "Svijetla", description: "Optimalan kontrast za dnevni rad i rad na izvještajima i analitici.", icon: Sun },
  { id: "dark", label: "Tamna", description: "Smanjeno naprezanje očiju uvečernjim satima i tokom noćnih volonterskih koordinacija.", icon: Moon },
  { id: "system", label: "Sistemski", description: "Automatski se prilagođava temi operativnog sistema vašeg računara ili telefona.", icon: Monitor },
];

function Preview({ id }: { id: ThemeMode }) {
  const light = "bg-white border-slate-200";
  const dark = "bg-slate-900 border-slate-700";
  const base = id === "dark" ? dark : light;

  return (
    <div className={`flex h-20 overflow-hidden rounded-lg border ${id === "system" ? "" : base}`} aria-hidden="true">
      {id === "system" ? (
        <>
          <div className={`w-1/2 border-r p-2 ${light}`}>
            <div className="h-2 w-8 rounded bg-blue-600" />
            <div className="mt-2 h-1.5 w-full rounded bg-slate-200" />
          </div>
          <div className={`w-1/2 p-2 ${dark}`}>
            <div className="h-2 w-8 rounded bg-blue-500" />
            <div className="mt-2 h-1.5 w-full rounded bg-slate-700" />
          </div>
        </>
      ) : (
        <div className="w-full p-2">
          <div className="h-2 w-10 rounded bg-blue-600" />
          <div className={`mt-2 h-1.5 w-full rounded ${id === "dark" ? "bg-slate-700" : "bg-slate-200"}`} />
          <div className={`mt-1.5 h-1.5 w-2/3 rounded ${id === "dark" ? "bg-slate-700" : "bg-slate-200"}`} />
        </div>
      )}
    </div>
  );
}

function AppearanceSection({ mode, onMode, appearance, onAppearance }: Props) {
  return (
    <SectionCard
      id="izgled"
      title="Izgled i Tema"
      description="Prilagodite radni prostor vizuelnim zahtjevima vašeg tima i uslovima osvjetljenja. Tema se primjenjuje odmah."
    >
      <div role="radiogroup" aria-label="Tema" className="grid gap-4 md:grid-cols-3">
        {THEMES.map((t) => {
          const active = mode === t.id;
          const Icon = t.icon;
          return (
            <button
              key={t.id}
              type="button"
              role="radio"
              aria-checked={active}
              onClick={() => onMode(t.id)}
              className={`rounded-xl border-2 p-3 text-left transition ${
                active
                  ? "border-blue-600 bg-blue-50 dark:bg-blue-950/40"
                  : "border-transparent bg-slate-50 hover:border-slate-300 dark:bg-slate-800 dark:hover:border-slate-600"
              }`}
            >
              <Preview id={t.id} />
              <p className="mt-3 flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-slate-100">
                <Icon size={16} className={active ? "text-blue-700" : "text-slate-500"} /> {t.label}
              </p>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">{t.description}</p>
              <p className={`mt-2 text-xs font-semibold ${active ? "text-blue-700 dark:text-blue-400" : "text-slate-500"}`}>
                {active ? "Trenutno aktivno" : "Kliknite za odabir"}
              </p>
            </button>
          );
        })}
      </div>

      <div className="mt-4 space-y-3">
        <div className="flex items-center justify-between gap-4 rounded-xl bg-slate-50 p-4 dark:bg-slate-800">
          <div>
            <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
              Kompaktni prikaz tabela i kartica{" "}
              <span className="ml-1 rounded-full bg-slate-200 px-2 py-0.5 text-[10px] font-bold uppercase text-slate-600 dark:bg-slate-700 dark:text-slate-300">
                Uskoro
              </span>
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Smanjuje vertikalne razmake za veći broj zadataka na jednom ekranu (sprint mod).
            </p>
          </div>
          <Toggle
            label="Kompaktni prikaz tabela i kartica"
            checked={appearance.compact}
            disabled
            onChange={(v) => onAppearance({ compact: v })}
          />
        </div>

        <div className="flex items-center justify-between gap-4 rounded-xl bg-slate-50 p-4 dark:bg-slate-800">
          <div>
            <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">Prikaz boja timova u navigaciji</p>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Jasne tačke u bojama (Dizajn, IT, PR, HR, Edu) na bočnoj traci i bedževima.
            </p>
          </div>
          <Toggle
            label="Prikaz boja timova u navigaciji"
            checked={appearance.showTeamColors}
            onChange={(v) => onAppearance({ showTeamColors: v })}
          />
        </div>
      </div>
    </SectionCard>
  );
}

export default AppearanceSection;