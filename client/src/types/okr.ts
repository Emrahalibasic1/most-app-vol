import type { TeamId } from "./task";

export type Confidence = "on_track" | "at_risk" | "critical";
export type OkrScope = "org" | "team";

export interface CheckIn {
  id: string;
  date: string; // ISO
  value: number;
  confidence: Confidence;
  comment: string;
}

export interface OkrKeyResult {
  id: string;
  code: string; // "KR 1.1"
  title: string;
  unit: string; // "članova", "h", "%"
  start: number;
  current: number;
  target: number;
  confidence: Confidence;
  note?: string;
  checkIns: CheckIn[];
  linkedTaskIds: string[];
}

export interface Objective {
  id: string;
  code: string; // "Cilj 1"
  title: string;
  scope: OkrScope;
  team?: TeamId; // za timske ciljeve
  teamsLabel?: string; // za organizacijske ciljeve
  ownerName: string;
  quarter: string; // "Q2 2025"
  archived: boolean;
  keyResults: OkrKeyResult[];
}

export const MIN_CHECKIN_COMMENT = 10;

export const CONFIDENCE: Record<
  Confidence,
  { label: string; hint: string; dotClass: string; badgeClass: string; barClass: string }
> = {
  on_track: {
    label: "Na putu",
    hint: "Visoka sigurnost",
    dotClass: "bg-emerald-500",
    badgeClass: "bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300",
    barClass: "bg-emerald-600",
  },
  at_risk: {
    label: "Rizik / Pažnja",
    hint: "Moguće kašnjenje",
    dotClass: "bg-amber-500",
    badgeClass: "bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300",
    barClass: "bg-amber-500",
  },
  critical: {
    label: "Kritično",
    hint: "Potrebna intervencija",
    dotClass: "bg-red-500",
    badgeClass: "bg-red-100 text-red-700 dark:bg-red-950 dark:text-red-300",
    barClass: "bg-red-500",
  },
};

/** Napredak KR-a u % (0–100). Radi i kada je manja vrijednost bolja (npr. 48h -> 12h). */
export function krProgress(kr: Pick<OkrKeyResult, "start" | "current" | "target">): number {
  const span = kr.target - kr.start;
  if (span === 0) return kr.current === kr.target ? 100 : 0;
  const raw = ((kr.current - kr.start) / span) * 100;
  return Math.round(Math.min(100, Math.max(0, raw)));
}

export function objectiveProgress(o: Objective): number {
  if (o.keyResults.length === 0) return 0;
  const sum = o.keyResults.reduce((acc, kr) => acc + krProgress(kr), 0);
  return Math.round(sum / o.keyResults.length);
}

export function formatValue(value: number, unit: string): string {
  return unit ? `${value} ${unit}` : String(value);
}