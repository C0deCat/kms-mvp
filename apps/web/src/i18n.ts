import i18next from 'i18next';
import { initReactI18next } from 'react-i18next';

export const translationsReady = i18next.use(initReactI18next).init({
  lng: 'ru',
  fallbackLng: 'ru',
  interpolation: { escapeValue: false },
  resources: {
    ru: {
      translation: {
        home: 'Главная',
        retry: 'Повторить',
        close: 'Закрыть',
        search: 'Поиск в пространстве «{{name}}»',
      },
    },
    en: {
      translation: { home: 'Home', retry: 'Retry', close: 'Close', search: 'Search in {{name}}' },
    },
  },
});
