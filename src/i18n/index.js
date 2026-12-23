import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

// Les fichiers de langue sont chargés par nom : locales/<langue>/<namespace>.json
const files = import.meta.glob('./locales/*/*.json', { eager: true, import: 'default' });
const resources = {};
for (const [path, content] of Object.entries(files)) {
  const [, lng, ns] = path.match(/locales\/(\w+)\/(\w+)\.json$/);
  (resources[lng] ??= {})[ns] = content;
}

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: 'fr',
    supportedLngs: ['fr', 'en'],
    nonExplicitSupportedLngs: true,
    load: 'languageOnly',
    defaultNS: 'common',
    detection: {
      // Pas de détection par navigateur : Googlebot (en-US) indexerait la version
      // anglaise à l'adresse française. L'anglais a sa propre adresse, ?lng=en.
      order: ['querystring', 'localStorage'],
      caches: ['localStorage'],
      lookupQuerystring: 'lng',
    },
    interpolation: { escapeValue: false },
  });

const syncLang = (lng) => {
  document.documentElement.lang = lng;
};

syncLang(i18n.resolvedLanguage);
i18n.on('languageChanged', () => syncLang(i18n.resolvedLanguage));

export const switchLanguage = () => {
  const next = i18n.resolvedLanguage === 'en' ? 'fr' : 'en';
  const url = new URL(window.location.href);
  if (next === 'en') url.searchParams.set('lng', 'en');
  else url.searchParams.delete('lng');
  window.history.replaceState(window.history.state, '', url);
  return i18n.changeLanguage(next);
};

export default i18n;
