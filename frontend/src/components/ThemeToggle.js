import { Moon, Sun } from "lucide-react";
import { useTheme } from "@/hooks/useTheme";

const ThemeToggle = ({ className = "" }) => {
  const { isLight, toggleTheme } = useTheme();

  return (
    <button
      type="button"
      onClick={toggleTheme}
      data-testid="theme-toggle"
      data-hover
      aria-label={isLight ? "Switch to dark mode" : "Switch to light mode"}
      title={isLight ? "Switch to dark mode" : "Switch to light mode"}
      className={`inline-flex items-center gap-1.5 border border-line/20 hover:border-acid text-bone hover:text-acid px-2.5 py-1.5 font-mono text-[10px] tracking-[0.18em] transition-colors ${className}`}
    >
      {isLight ? <Moon size={13} /> : <Sun size={13} />}
      <span className="hidden sm:inline">{isLight ? "DARK" : "LIGHT"}</span>
    </button>
  );
};

export default ThemeToggle;
