export const BRAND_NAME = 'Kitchen Crop';

export const SUPPORTED_LOCALES = ['en', 'ar'] as const;

export type AppLocale = (typeof SUPPORTED_LOCALES)[number];

export const DEFAULT_LOCALE: AppLocale = 'en';

export type TextDirection = 'ltr' | 'rtl';

export const LOCALE_META: Record<
  AppLocale,
  { nativeLabel: string; dir: TextDirection }
> = {
  en: { nativeLabel: 'English', dir: 'ltr' },
  ar: { nativeLabel: 'العربية', dir: 'rtl' },
};

export function resolveLocaleSwitchPath(params: {
  targetLocale: AppLocale;
  currentLocale: AppLocale;
  currentPathname: string;
  currentSearch?: string;
  alternateHref?: string | null;
}): string {
  const {
    targetLocale,
    currentLocale,
    currentPathname,
    currentSearch = '',
    alternateHref,
  } = params;

  if (alternateHref && alternateHref.trim().length > 0) {
    try {
      const parsed = new URL(alternateHref, 'http://localhost');
      return `${parsed.pathname}${parsed.search || currentSearch}`;
    } catch {
      // Fall back to locale prefix swap if alternate URL cannot be parsed
    }
  }

  const localePrefixPattern = new RegExp(`^/${currentLocale}(?=/|$)`);
  const switchedPath = localePrefixPattern.test(currentPathname)
    ? currentPathname.replace(localePrefixPattern, `/${targetLocale}`)
    : `/${targetLocale}${currentPathname.startsWith('/') ? currentPathname : `/${currentPathname}`}`;

  return `${switchedPath}${currentSearch}`;
}
