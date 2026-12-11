import { Mail, MessageSquare, MonitorSmartphone } from "lucide-react";
import type { Channel, DigestMode, NotificationEvent, NotificationEventId, NotificationPrefs } from "../../types/settings";
import { CHANNELS, DIGEST_OPTIONS } from "../../types/settings";
import SectionCard from "./SectionCard";

type Props = {
  events: NotificationEvent[];
  prefs: NotificationPrefs;
  email: string;
  digest: DigestMode;
  onToggle: (eventId: NotificationEventId, channel: Channel) => void;
  onDigest: (mode: DigestMode) => void;
};

function NotificationsSection({ events, prefs, email, digest, onToggle, onDigest }: Props) {
  const count = (channel: Channel) => events.filter((e) => prefs[e.id][channel]).length;

  const summary = [
    { id: "email" as const, title: "E-mail", line: email, icon: Mail },
    { id: "web" as const, title: "Web & Push", line: "Obavijesti u aplikaciji i pregledniku", icon: MonitorSmartphone },
    { id: "push" as const, title: "Discord / Slack", line: "#volonterihub-obavijesti", icon: MessageSquare },
  ];

  return (
    <SectionCard
      id="notifikacije"
      title="Kanali i Notifikacije"
      description="Konfigurišite gdje i kada primate upozorenja o zadacima, rokovima i volonterima."
    >
      <div className="grid gap-3 md:grid-cols-3">
        {summary.map((s) => {
          const Icon = s.icon;
          const n = count(s.id);
          return (
            <div key={s.id} className="rounded-xl bg-blue-50 p-4 text-sm dark:bg-slate-800">
              <p className="flex items-center gap-2 font-bold text-slate-900 dark:text-slate-100">
                <Icon size={16} className="text-blue-700" /> {s.title}
              </p>
              <p className="mt-1 truncate text-xs text-slate-600 dark:text-slate-400">{s.line}</p>
              <p className={`mt-1 text-xs font-semibold ${n > 0 ? "text-emerald-700 dark:text-emerald-400" : "text-slate-500"}`}>
                {n > 0 ? `Aktivno za ${n} od ${events.length} događaja` : "Isključeno"}
              </p>
            </div>
          );
        })}
      </div>

      <div className="mt-5 overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-700">
        <table className="w-full min-w-[34rem] text-sm">
          <thead className="bg-blue-50 text-xs font-bold uppercase tracking-wide text-slate-500 dark:bg-slate-800">
            <tr>
              <th scope="col" className="px-4 py-3 text-left">Događaj / tip obavijesti</th>
              {CHANNELS.map((c) => (
                <th key={c.id} scope="col" className="w-24 px-2 py-3 text-center">
                  {c.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
            {events.map((ev) => (
              <tr key={ev.id} className={ev.urgent ? "bg-red-50 dark:bg-red-950/20" : ""}>
                <th scope="row" className="px-4 py-3 text-left font-normal">
                  <p
                    className={`flex items-center gap-2 font-semibold ${
                      ev.urgent ? "text-red-700 dark:text-red-400" : "text-slate-900 dark:text-slate-100"
                    }`}
                  >
                    {ev.title}
                    {ev.urgent && (
                      <span className="rounded bg-red-600 px-1.5 py-0.5 text-[10px] font-bold uppercase text-white">
                        Hitno
                      </span>
                    )}
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">{ev.description}</p>
                </th>
                {CHANNELS.map((c) => (
                  <td key={c.id} className="px-2 py-3 text-center">
                    <input
                      type="checkbox"
                      checked={prefs[ev.id][c.id]}
                      onChange={() => onToggle(ev.id, c.id)}
                      aria-label={`${ev.title}: ${c.label}`}
                      className="h-4 w-4 accent-blue-700"
                    />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-4 flex flex-col gap-3 rounded-xl bg-blue-50 p-4 md:flex-row md:items-center md:justify-between dark:bg-slate-800">
        <div>
          <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">Dnevni / Sedmični sažetak e-mailom</p>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Konsolidirani izvještaj o realizaciji zadataka bez pojedinačnih notifikacija.
          </p>
        </div>
        <div role="radiogroup" aria-label="Učestalost sažetka" className="inline-flex rounded-lg bg-white p-1 dark:bg-slate-900">
          {DIGEST_OPTIONS.map((o) => {
            const active = digest === o.id;
            return (
              <button
                key={o.id}
                type="button"
                role="radio"
                aria-checked={active}
                onClick={() => onDigest(o.id)}
                className={`rounded-md px-3 py-1.5 text-xs font-semibold transition ${
                  active ? "bg-blue-700 text-white" : "text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
                }`}
              >
                {o.label}
              </button>
            );
          })}
        </div>
      </div>
    </SectionCard>
  );
}

export default NotificationsSection;