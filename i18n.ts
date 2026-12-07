import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import tk from './locales/tk.json';
import tr from './locales/tr.json';
import en from './locales/en.json';

void i18n.use(initReactI18next).init({
  resources: {
    tk: { translation: tk },
    tr: { translation: tr },
    en: { translation: en },
  },
  lng: 'tk',
  fallbackLng: 'tk',
  interpolation: { escapeValue: false },
  compatibilityJSON: 'v4',
});

export default i18n;
