import { Moon, Sun } from "lucide-react";
import { useTheme } from "../hooks/useTheme";

function ThemeToggle() {
  const { isDark, setMode } = useTheme();

  return (
    <button
      onClick={() => setMode(isDark ? "light" : "dark")}
      aria-label={isDark ? "Svijetla tema" : "Tamna tema"}
      className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
    >
      {isDark ? <Sun size={18} /> : <Moon size={18} />}
    </button>
  );
}

export default ThemeToggle;