import { createContext, useContext, useState, useEffect, useCallback, useRef } from 'react';

/**
 * ThemeContext – Adaptify CI (Dezember 2026)
 *
 * Hell/Dunkel per Klasse auf <html>. Bei jedem Wechsel läuft kurz
 * (etwa 1 Sekunde) der Matrix-Regen in den neuen Farben, ohne etwas zu
 * blockieren. Wer „Bewegung reduzieren“ eingestellt hat, bekommt einen
 * schlichten Wechsel. Wellen-Übergang und Easter Eggs sind entfernt.
 */

const ThemeContext = createContext(null);

// Dauer des Matrix-Übergangs in ms
export const MATRIX_DURATION = 1100;
// Zeitpunkt, an dem unter dem Regen das Theme umspringt
const SWITCH_DELAY = 140;

const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export function ThemeProvider({ children }) {
  // true = dunkel
  const [isDark, setIsDark] = useState(() => {
    if (typeof window === 'undefined') return true;
    const stored = localStorage.getItem('adaptify-theme');
    if (stored) return stored === 'dark';
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  // Zählt Wechsel hoch, jeder neue Wert startet den Matrix-Übergang
  const [matrixRun, setMatrixRun] = useState({ id: 0, toDark: isDark });
  const switchTimer = useRef(null);

  // Theme auf <html> anwenden
  useEffect(() => {
    const root = document.documentElement;
    root.classList.remove('light', 'dark');
    root.classList.add(isDark ? 'dark' : 'light');
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', isDark ? '#0A0D12' : '#F7F8FA');
  }, [isDark]);

  // Systemeinstellung folgen, solange niemand selbst gewählt hat
  useEffect(() => {
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const handler = (e) => {
      if (!localStorage.getItem('adaptify-theme')) setIsDark(e.matches);
    };
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  const toggleTheme = useCallback(() => {
    const next = !isDark;
    localStorage.setItem('adaptify-theme', next ? 'dark' : 'light');

    if (prefersReducedMotion()) {
      setIsDark(next);
      return;
    }

    setMatrixRun((run) => ({ id: run.id + 1, toDark: next }));
    if (switchTimer.current) clearTimeout(switchTimer.current);
    switchTimer.current = setTimeout(() => setIsDark(next), SWITCH_DELAY);
  }, [isDark]);

  useEffect(() => () => {
    if (switchTimer.current) clearTimeout(switchTimer.current);
  }, []);

  return (
    <ThemeContext.Provider value={{ isDark, toggleTheme, matrixRun }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) throw new Error('useTheme must be used within ThemeProvider');
  return context;
}

export default ThemeContext;
