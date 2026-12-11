import type { TeamId } from "../types/task";
import type { NotificationEvent, UserSettings } from "../types/settings";

export const NOTIFICATION_EVENTS: NotificationEvent[] = [
  {
    id: "task_assigned",
    title: "Novi zadatak dodijeljen meni",
    description: "Kada vas član tima ili koordinator zaduži za novu aktivnost.",
  },
  {
    id: "sla_alert",
    title: "Upozorenje o prekoračenju roka (SLA Alert)",
    description: "Obavijest 24h prije isteka ili čim zadatak pređe zadani termin.",
    urgent: true,
  },
  {
    id: "completion_review",
    title: "Završni osvrt unesen od strane volontera",
    description: "Ključno za PM-a: volonter završio zadatak i čeka odobrenje/feedback.",
  },
  {
    id: "okr_checkin",
    title: "Sedmični OKR Check-in podsjetnik",
    description: "Svakog petka u 14:00h za unos napretka ključnih rezultata tima.",
  },
  {
    id: "onboarding_request",
    title: "Novi zahtjev za prijem volontera (Onboarding)",
    description: "Kada se nova osoba prijavi u bazu ili pošalje prijavu za tim.",
  },
];

export const HOME_TEAM_OPTIONS = [
  "Koordinacija & Upravljanje (5 timova)",
  "Dizajn tim",
  "IT Inženjering",
  "PR & Komunikacije",
  "HR & Volonteri",
  "Edu & Radionice",
];

export const TIMEZONE_OPTIONS = [
  "Sarajevo, Zagreb, Beograd (CET / UTC+1) • Ljetno računanje vremena",
  "London (GMT / UTC+0)",
  "Berlin, Beč, Rim (CET / UTC+1)",
  "Istanbul (TRT / UTC+3)",
];

export const DEFAULT_SETTINGS: UserSettings = {
  profile: {
    fullName: "Amina Hadžić",
    email: "amina.hadzic@volonteri.ba",
    phone: "+387 61 234 567",
    homeTeam: HOME_TEAM_OPTIONS[0],
    language: "bs",
    timezone: TIMEZONE_OPTIONS[0],
    bio: "Koordinator volonterskih aktivnosti i projekt menadžer u platformi VolonteriHub. Fokus na osnaživanju mladih i digitalizaciji procesa.",
  },
  appearance: { compact: false, showTeamColors: true },
  notifications: {
    task_assigned: { email: true, web: true, push: true },
    sla_alert: { email: true, web: true, push: true },
    completion_review: { email: true, web: true, push: false },
    okr_checkin: { email: true, web: true, push: false },
    onboarding_request: { email: true, web: true, push: true },
  },
  digest: "weekly",
};

export const CURRENT_USER = {
  initials: "AH",
  roleLabel: "Administrator & Projekt Menadžer (PM)",
  shortRole: "PM / Superadministrator",
  memberSince: "2024-01-15",
  tasksDone: 168,
  coordinatedTeams: 5,
  okrFulfilled: 84,
  teamAccess: [
    { teamId: "dizajn", count: 8 },
    { teamId: "it", count: 14 },
    { teamId: "pr", count: 6 },
    { teamId: "hr", count: 11 },
    { teamId: "edu", count: 5 },
  ] as { teamId: TeamId; count: number }[],
  security: {
    twoFactorApp: "Authenticator App",
    twoFactorHint: "Google Auth / 1Password",
    lastLogin: "Danas, 10:42h • Sarajevo, BiH",
    lastLoginDevice: "Chrome v124 na macOS (IP: 77.78.192.xx)",
  },
};