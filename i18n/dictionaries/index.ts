import type { AppLocale } from '../config';
import { arDictionary } from './ar';
import { enDictionary } from './en';
import type { TranslationDictionary } from './types';

export type { TranslationDictionary };

export const DICTIONARIES: Record<AppLocale, TranslationDictionary> = {
  en: enDictionary,
  ar: arDictionary,
};

export function getDictionary(locale: AppLocale): TranslationDictionary {
  return DICTIONARIES[locale] ?? enDictionary;
}
