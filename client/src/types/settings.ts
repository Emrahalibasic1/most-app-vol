export type Language = "bs" | "en";
export type Channel = "email" | "web" | "push";
export type NotificationEventId =
  | "task_assigned"
  | "sla_alert"
  | "completion_review"
  | "okr_checkin"
  | "onboarding_request";
export type DigestMode = "off" | "daily" | "weekly";

export interface ProfileData {
  fullName: string;
  email: string;
  phone: string;
  homeTeam: string;
  language: Language;
  timezone: string;
  bio: string;
}

export interface AppearanceData {
  compact: boolean;
  showTeamColors: boolean;
}

export type NotificationPrefs = Record<NotificationEventId, Record<Channel, boolean>>;

export interface UserSettings {
  profile: ProfileData;
  appearance: AppearanceData;
  notifications: NotificationPrefs;
  digest: DigestMode;
}

export interface NotificationEvent {
  id: NotificationEventId;
  title: string;
  description: string;
  urgent?: boolean;
}

export const BIO_MAX = 280;

export const CHANNELS: { id: Channel; label: string }[] = [
  { id: "email", label: "E-mail" },
  { id: "web", label: "Web/App" },
  { id: "push", label: "Push/Kanal" },
];

export const DIGEST_OPTIONS: { id: DigestMode; label: string }[] = [
  { id: "off", label: "Isključeno" },
  { id: "daily", label: "Dnevno" },
  { id: "weekly", label: "Ponedjeljkom ujutro" },
];