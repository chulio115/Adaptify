import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

import de from './locales/de.json';
import en from './locales/en.json';

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources: {
      de: { translation: de },
      en: { translation: en }
    },
    fallbackLng: 'de',
    interpolation: {
      escapeValue: false
    },
    detection: {
      order: ['localStorage', 'navigator'],
      caches: ['localStorage']
    }
  });

// <html lang> mitführen: richtige Silbentrennung und Vorlesen
const setHtmlLang = (lng) => {
  if (typeof document !== 'undefined') {
    document.documentElement.lang = (lng || 'de').startsWith('en') ? 'en' : 'de';
  }
};
setHtmlLang(i18n.resolvedLanguage || i18n.language);
i18n.on('languageChanged', setHtmlLang);

export default i18n;
