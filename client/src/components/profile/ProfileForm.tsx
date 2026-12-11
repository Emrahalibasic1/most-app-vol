import type { ReactNode } from "react";
import { BadgeCheck, Lock } from "lucide-react";
import type { ProfileData } from "../../types/settings";
import { BIO_MAX } from "../../types/settings";
import { HOME_TEAM_OPTIONS, TIMEZONE_OPTIONS } from "../../data/mockSettings";
import SectionCard from "./SectionCard";

export type ProfileErrors = Partial<Record<keyof ProfileData, string>>;

type Props = {
  value: ProfileData;
  errors: ProfileErrors;
  initials: string;
  roleLabel: string;
  onChange: (patch: Partial<ProfileData>) => void;
};

const inputClass =
  "w-full rounded-lg border bg-blue-50/60 px-3 py-2.5 text-sm text-slate-900 focus:outline-2 focus:outline-blue-500 dark:bg-slate-800 dark:text-slate-100";

function Field({
  id,
  label,
  error,
  hint,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  hint?: ReactNode;
  children: ReactNode;
}) {
  return (
    <div>
      <div className="mb-1.5 flex items-center justify-between">
        <label htmlFor={id} className="text-sm font-semibold text-slate-800 dark:text-slate-200">
          {label}
        </label>
        {hint}
      </div>
      {children}
      {error && (
        <p id={`${id}-error`} className="mt-1 text-xs text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}

function border(error?: string) {
  return error ? "border-red-500" : "border-transparent dark:border-slate-700";
}

function ProfileForm({ value, errors, initials, roleLabel, onChange }: Props) {
  return (
    <SectionCard
      id="profil"
      title="Lični podaci i profil"
      description="Ovi podaci su vidljivi članovima volonterskih timova i koordinatorima projekata."
    >
      <div className="flex items-center gap-4 rounded-xl bg-blue-50 p-4 dark:bg-slate-800">
        <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-blue-700 text-xl font-bold text-white">
          {initials}
        </div>
        <div className="min-w-0">
          <p className="flex items-center gap-1.5 font-bold text-slate-900 dark:text-slate-100">
            {value.fullName || "—"} <BadgeCheck size={16} className="text-blue-600" />
          </p>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Inicijali se generišu iz imena. Slanje profilne slike bit će dostupno uz backend.
          </p>
        </div>
      </div>

      <div className="mt-5 grid gap-4 md:grid-cols-2">
        <Field id="p-name" label="Ime i prezime" error={errors.fullName}>
          <input
            id="p-name"
            value={value.fullName}
            onChange={(e) => onChange({ fullName: e.target.value })}
            aria-invalid={!!errors.fullName}
            aria-describedby={errors.fullName ? "p-name-error" : undefined}
            className={`${inputClass} ${border(errors.fullName)}`}
          />
        </Field>

        <Field id="p-role" label="Primarna uloga">
          <div className="relative">
            <input
              id="p-role"
              value={roleLabel}
              readOnly
              className={`${inputClass} cursor-not-allowed pr-9 text-slate-500 ${border()}`}
            />
            <Lock size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400" />
          </div>
        </Field>

        <Field
          id="p-email"
          label="E-mail adresa"
          error={errors.email}
          hint={<span className="text-xs font-semibold text-emerald-600">● Verifikovano</span>}
        >
          <input
            id="p-email"
            type="email"
            value={value.email}
            onChange={(e) => onChange({ email: e.target.value })}
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? "p-email-error" : undefined}
            className={`${inputClass} ${border(errors.email)}`}
          />
        </Field>

        <Field id="p-phone" label="Broj telefona" error={errors.phone}>
          <input
            id="p-phone"
            type="tel"
            value={value.phone}
            onChange={(e) => onChange({ phone: e.target.value })}
            aria-invalid={!!errors.phone}
            aria-describedby={errors.phone ? "p-phone-error" : undefined}
            className={`${inputClass} ${border(errors.phone)}`}
          />
        </Field>

        <Field id="p-team" label="Matični tim">
          <select
            id="p-team"
            value={value.homeTeam}
            onChange={(e) => onChange({ homeTeam: e.target.value })}
            className={`${inputClass} ${border()}`}
          >
            {HOME_TEAM_OPTIONS.map((o) => (
              <option key={o}>{o}</option>
            ))}
          </select>
        </Field>

        <Field id="p-lang" label="Jezik platforme">
          <select
            id="p-lang"
            value={value.language}
            onChange={(e) => onChange({ language: e.target.value as ProfileData["language"] })}
            className={`${inputClass} ${border()}`}
          >
            <option value="bs">Bosanski (BS)</option>
            <option value="en">English (EN)</option>
          </select>
        </Field>
      </div>

      <div className="mt-4">
        <Field id="p-tz" label="Vremenska zona i lokalitet">
          <select
            id="p-tz"
            value={value.timezone}
            onChange={(e) => onChange({ timezone: e.target.value })}
            className={`${inputClass} ${border()}`}
          >
            {TIMEZONE_OPTIONS.map((o) => (
              <option key={o}>{o}</option>
            ))}
          </select>
        </Field>
      </div>

      <div className="mt-4">
        <Field
          id="p-bio"
          label="Kratka biografija / O meni"
          hint={
            <span className="text-xs text-slate-500">
              {value.bio.length} / {BIO_MAX} karaktera
            </span>
          }
        >
          <textarea
            id="p-bio"
            rows={4}
            maxLength={BIO_MAX}
            value={value.bio}
            onChange={(e) => onChange({ bio: e.target.value })}
            className={`${inputClass} resize-none ${border()}`}
          />
        </Field>
      </div>
    </SectionCard>
  );
}

export default ProfileForm;