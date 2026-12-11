import { DEFAULT_SETTINGS } from "../data/mockSettings";
import type { UserSettings } from "../types/settings";

/**
 * Privremeno čuvanje u localStorage. Kad dođe backend, zamijenit će se
 * samo funkcije load()/persist() (API poziv) – ostatak aplikacije ostaje isti.
 */
const KEY = "volonterihub.settings";

function merge(stored: Partial<UserSettings>): UserSettings {
  return {
    profile: { ...DEFAULT_SETTINGS.profile, ...stored.profile },
    appearance: { ...DEFAULT_SETTINGS.appearance, ...stored.appearance },
    notifications: { ...DEFAULT_SETTINGS.notifications, ...stored.notifications },
    digest: stored.digest ?? DEFAULT_SETTINGS.digest,
  };
}

function load(): UserSettings {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? merge(JSON.parse(raw) as Partial<UserSettings>) : DEFAULT_SETTINGS;
  } catch {
    return DEFAULT_SETTINGS;
  }
}

function persist(settings: UserSettings): void {
  try {
    localStorage.setItem(KEY, JSON.stringify(settings));
  } catch {
    /* privatni mod: postavke važe samo do osvježavanja */
  }
}

let cache: UserSettings = load();
const listeners = new Set<() => void>();

export function getSettings(): UserSettings {
  return cache;
}

export function saveSettings(next: UserSettings): void {
  cache = next;
  persist(next);
  listeners.forEach((l) => l());
}

export function subscribeSettings(callback: () => void): () => void {
  listeners.add(callback);
  return () => listeners.delete(callback);
}