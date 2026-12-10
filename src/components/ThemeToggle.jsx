import { Sun, Moon } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

/**
 * ThemeToggle – schlichter runder Schalter (CI Dezember 2026)
 * Fläche + feine Linie, Lucide-Icon mit Strich 1,5, kein Glow.
 */
export default function ThemeToggle() {
  const { isDark, toggleTheme } = useTheme();
  const Icon = isDark ? Sun : Moon;

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className="relative w-11 h-11 rounded-full flex items-center justify-center border border-line bg-surface text-fg hover:border-brand hover:text-brand active:scale-95 touch-manipulation"
      aria-label={isDark ? 'Light Mode aktivieren' : 'Dark Mode aktivieren'}
      role="switch"
      aria-checked={!isDark}
    >
      <Icon className="w-5 h-5" strokeWidth={1.5} aria-hidden="true" />
    </button>
  );
}
