import type { BelowTheme } from "@/lib/belowTheme";
import "./ThemeToggle.css";

type ThemeToggleProps = {
  theme: BelowTheme;
  onToggle: () => void;
};

export function ThemeToggle({ theme, onToggle }: ThemeToggleProps) {
  const isDark = theme === "dark";

  return (
    <button
      type="button"
      className="theme-toggle"
      onClick={onToggle}
      aria-pressed={isDark}
      aria-label={isDark ? "Activar modo claro" : "Activar modo oscuro"}
    >
      <span className="theme-toggle__track">
        <span
          className={`theme-toggle__option${isDark ? "" : " theme-toggle__option--active"}`}
          aria-hidden="true"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
            <circle cx="12" cy="12" r="4.25" />
            <path d="M12 3v1.75M12 19.25V21M5.05 5.05l1.24 1.24M17.71 17.71l1.24 1.24M3 12h1.75M19.25 12H21M5.05 18.95l1.24-1.24M17.71 6.29l1.24-1.24" />
          </svg>
        </span>
        <span
          className={`theme-toggle__option${isDark ? " theme-toggle__option--active" : ""}`}
          aria-hidden="true"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
            <path d="M20 14.5A7.5 7.5 0 0 1 9.5 4 6 6 0 1 0 20 14.5Z" />
          </svg>
        </span>
        <span className="theme-toggle__thumb" data-theme={theme} aria-hidden="true" />
      </span>
    </button>
  );
}
