import { useTheme } from "../../../contexts/ThemeContext";

export default function ThemeToggle() {
  const { toggleTheme, isDark } = useTheme();
  const nextTheme = isDark ? "light" : "dark";
  
  return (
    <button
      className="switch"
      type="button"
      onClick={toggleTheme}
      aria-label={`Switch to ${nextTheme} mode`}
    >
      <svg class="ico ico-sun" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="5" /><g stroke-width="2" stroke-linecap="round" fill="none"><path d="M12 1v3M12 20v3M1 12h3M20 12h3M4 4l2 2M18 18l2 2M20 4l-2 2M6 18l-2 2" /></g></svg>
      <svg class="ico ico-moon" viewBox="0 0 24 24" aria-hidden="true"><path d="M21 12.8A9 9 0 1111.2 3 7 7 0 0021 12.8z"/></svg>
      <span class="knob" aria-hidden="true"></span>
    </button>
  );
}
