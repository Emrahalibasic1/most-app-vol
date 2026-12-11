import { useState } from "react";
import { Check } from "lucide-react";
import { useSettings } from "../hooks/useSettings";
import { useTheme } from "../hooks/useTheme";
import { saveSettings } from "../lib/settingsStore";
import { useToast } from "../components/toast/ToastContext";
import { CURRENT_USER, NOTIFICATION_EVENTS } from "../data/mockSettings";
import type { AppearanceData, Channel, DigestMode, NotificationEventId, ProfileData, UserSettings } from "../types/settings";
import ProfileForm from "../components/profile/ProfileForm";
import type { ProfileErrors } from "../components/profile/ProfileForm";
import AppearanceSection from "../components/profile/AppearanceSection";
import NotificationsSection from "../components/profile/NotificationsSection";
import ProfileAside from "../components/profile/ProfileAside";

const TABS = [
  { id: "profil", label: "Lični profil" },
  { id: "izgled", label: "Izgled & Tema" },
  { id: "notifikacije", label: "Notifikacije & Kanali" },
  { id: "sigurnost", label: "Sigurnost & Pristup" },
  { id: "uloge", label: "Uloge & Timovi" },
];

function validate(p: ProfileData): ProfileErrors {
  const errors: ProfileErrors = {};
  if (p.fullName.trim().length < 2) errors.fullName = "Unesi ime i prezime (najmanje 2 karaktera).";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(p.email.trim())) errors.email = "Unesi ispravnu e-mail adresu.";
  if (p.phone.trim() !== "" && !/^\+?[\d\s()/-]{6,}$/.test(p.phone.trim())) {
    errors.phone = "Unesi ispravan broj telefona, npr. +387 61 234 567.";
  }
  return errors;
}

function Profile() {
  const saved = useSettings();
  const { mode, setMode } = useTheme();
  const toast = useToast();

  const [draft, setDraft] = useState<UserSettings>(saved);
  const [errors, setErrors] = useState<ProfileErrors>({});
  const [activeTab, setActiveTab] = useState("profil");

  const dirty = JSON.stringify(draft) !== JSON.stringify(saved);

  function patchProfile(patch: Partial<ProfileData>) {
    setDraft((d) => ({ ...d, profile: { ...d.profile, ...patch } }));
    setErrors((e) => {
      const next = { ...e };
      for (const key of Object.keys(patch) as (keyof ProfileData)[]) delete next[key];
      return next;
    });
  }

  function patchAppearance(patch: Partial<AppearanceData>) {
    setDraft((d) => ({ ...d, appearance: { ...d.appearance, ...patch } }));
  }

  function toggleNotification(eventId: NotificationEventId, channel: Channel) {
    setDraft((d) => ({
      ...d,
      notifications: {
        ...d.notifications,
        [eventId]: { ...d.notifications[eventId], [channel]: !d.notifications[eventId][channel] },
      },
    }));
  }

  function setDigest(digest: DigestMode) {
    setDraft((d) => ({ ...d, digest }));
  }

  function handleSave() {
    const found = validate(draft.profile);
    setErrors(found);
    if (Object.keys(found).length > 0) {
      toast("Provjerite označena polja u profilu.", "error");
      document.getElementById("profil")?.scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }
    saveSettings(draft);
    toast("Postavke su sačuvane.", "success");
  }

  function handleDiscard() {
    setDraft(saved);
    setErrors({});
  }

  function goTo(id: string) {
    setActiveTab(id);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  return (
    <div className="p-6">
      <p className="text-xs text-slate-500">VolonteriHub › Korisnički račun › Profil &amp; Postavke</p>

      <div className="mt-2 flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
        <div>
          <h1 className="flex flex-wrap items-center gap-3 text-2xl font-bold text-slate-900 dark:text-slate-100">
            Profil i Postavke
            <span className="rounded-full bg-blue-100 px-2 py-0.5 text-xs font-bold text-blue-700 dark:bg-blue-950 dark:text-blue-300">
              {CURRENT_USER.shortRole}
            </span>
          </h1>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Upravljajte ličnim podacima, preferencijama prikaza teme, kanalima obavijesti i sigurnosnim postavkama računa.
          </p>
        </div>
        <div className="flex gap-3">
          <button
            type="button"
            onClick={handleDiscard}
            disabled={!dirty}
            className="rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
          >
            Odbaci izmjene
          </button>
          <button
            type="button"
            onClick={handleSave}
            disabled={!dirty}
            className="inline-flex items-center gap-2 rounded-lg bg-blue-700 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-800 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <Check size={16} /> Sačuvaj postavke
          </button>
        </div>
      </div>

      <nav aria-label="Sekcije postavki" className="mt-6 flex flex-wrap gap-2">
        {TABS.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => goTo(t.id)}
            aria-current={activeTab === t.id ? "true" : undefined}
            className={`rounded-full px-4 py-1.5 text-sm font-semibold transition ${
              activeTab === t.id
                ? "bg-blue-700 text-white"
                : "bg-white text-slate-600 hover:bg-slate-100 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
            }`}
          >
            {t.label}
          </button>
        ))}
      </nav>

      <div className="mt-6 grid items-start gap-6 xl:grid-cols-[minmax(0,1fr)_22rem]">
        <div className="space-y-6">
          <ProfileForm
            value={draft.profile}
            errors={errors}
            initials={CURRENT_USER.initials}
            roleLabel={CURRENT_USER.roleLabel}
            onChange={patchProfile}
          />
          <AppearanceSection
            mode={mode}
            onMode={setMode}
            appearance={draft.appearance}
            onAppearance={patchAppearance}
          />
          <NotificationsSection
            events={NOTIFICATION_EVENTS}
            prefs={draft.notifications}
            email={draft.profile.email}
            digest={draft.digest}
            onToggle={toggleNotification}
            onDigest={setDigest}
          />
        </div>
        <ProfileAside fullName={draft.profile.fullName} />
      </div>
    </div>
  );
}

export default Profile;