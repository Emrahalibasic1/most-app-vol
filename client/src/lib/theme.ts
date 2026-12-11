export type ThemeMode = "light" | "dark" | "system";

const KEY = "theme";
const EVENT = "volonterihub:theme";
const QUERY = "(prefers-color-scheme: dark)";

function isMode(value: string | null): value is ThemeMode {
  return value === "light" || value === "dark" || value === "system";
}

export function getThemeMode(): ThemeMode {
  try {
    const stored = localStorage.getItem(KEY);
    return isMode(stored) ? stored : "light";
  } catch {
    return "light";
  }
}

function systemPrefersDark(): boolean {
  return window.matchMedia(QUERY).matches;
}

export function getIsDark(): boolean {
  const mode = getThemeMode();
  return mode === "dark" || (mode === "system" && systemPrefersDark());
}

function applyClass(): void {
  document.documentElement.classList.toggle("dark", getIsDark());
}

export function setThemeMode(mode: ThemeMode): void {
  try {
    localStorage.setItem(KEY, mode);
  } catch {
    /* privatni mod: tema važi samo do osvježavanja */
  }
  applyClass();
  window.dispatchEvent(new Event(EVENT));
}

export function subscribeTheme(callback: () => void): () => void {
  window.addEventListener(EVENT, callback);
  return () => window.removeEventListener(EVENT, callback);
}

/** Poziva se jednom pri pokretanju aplikacije (main.tsx), prije prvog rendera. */
export function initTheme(): void {
  applyClass();

  const notify = () => {
    applyClass();
    window.dispatchEvent(new Event(EVENT));
  };

  // Promjena sistemske teme (važi samo u "Sistemski" modu)
  window.matchMedia(QUERY).addEventListener("change", () => {
    if (getThemeMode() === "system") notify();
  });

  // Promjena teme u drugom tabu
  window.addEventListener("storage", (e) => {
    if (e.key === KEY) notify();
  });
}