import { defineRouting } from 'next-intl/routing';
import { DEFAULT_LOCALE, SUPPORTED_LOCALES } from './config';

export const routing = defineRouting({
  locales: SUPPORTED_LOCALES,
  defaultLocale: DEFAULT_LOCALE,
  localePrefix: 'always',
  pathnames: {
    '/': '/',
    '/plants/[slug]': {
      en: '/plants/[slug]',
      ar: '/نباتات/[slug]',
    },
    '/dev-assets': {
      en: '/dev-assets',
      ar: '/صور-التطوير',
    },
  },
});
