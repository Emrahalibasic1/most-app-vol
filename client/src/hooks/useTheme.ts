import { useSyncExternalStore } from "react";
import { getIsDark, getThemeMode, setThemeMode, subscribeTheme } from "../lib/theme";

export function useTheme() {
  const mode = useSyncExternalStore(subscribeTheme, getThemeMode);
  const isDark = useSyncExternalStore(subscribeTheme, getIsDark);
  return { mode, isDark, setMode: setThemeMode };
}