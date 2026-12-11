import { useCallback } from 'react';
import { useTranslation } from 'react-i18next';
import { Globe } from 'lucide-react';

/**
 * LanguageToggle – Deutsch/Englisch (CI Dezember 2026)
 * Schlichte Pille mit Globus und Sprachkürzel, kein Glow, keine Easter Eggs.
 */
export default function LanguageToggle() {
  const { i18n } = useTranslation();
  const isGerman = (i18n.language?.substring(0, 2) || 'de') === 'de';

  const toggleLanguage = useCallback(() => {
    const next = isGerman ? 'en' : 'de';
    i18n.changeLanguage(next);
    try { localStorage.setItem('i18nextLng', next); } catch (e) { /* privater Modus */ }
  }, [i18n, isGerman]);

  return (
    <button
      type="button"
      onClick={toggleLanguage}
      className="h-11 px-3 rounded-full flex items-center gap-1.5 border border-line bg-surface text-fg text-xs font-semibold tracking-wide hover:border-brand hover:text-brand active:scale-95 touch-manipulation"
      aria-label={isGerman ? 'Switch to English' : 'Auf Deutsch wechseln'}
      title={isGerman ? 'Switch to English' : 'Auf Deutsch wechseln'}
    >
      <Globe className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
      <span>{isGerman ? 'DE' : 'EN'}</span>
    </button>
  );
}
