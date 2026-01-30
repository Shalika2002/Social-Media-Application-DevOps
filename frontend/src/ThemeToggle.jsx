import { useTheme } from "./ThemeContext";

function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const isLight = theme === "light";

  return (
    <button
      type="button"
      className="btn btn--ghost theme-toggle"
      onClick={toggleTheme}
      aria-pressed={isLight}
      title={`Switch to ${isLight ? "dark" : "light"} mode`}
    >
      <span className="theme-toggle__icon" aria-hidden="true">{isLight ? "🌞" : "🌙"}</span>
      {isLight ? "Light" : "Dark"}
    </button>
  );
}

export default ThemeToggle;
