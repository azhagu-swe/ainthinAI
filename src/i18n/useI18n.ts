import { createContext, useContext } from 'react';
import { interpolate, pluralKey, resolveTranslation } from './format';
import { en, type TranslationKey } from './locales/en';
import type { Locale, TranslationVars } from './types';

export interface I18nValue {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: (key: TranslationKey, vars?: TranslationVars) => string;
  /** Plural-aware translate: `tp('search.results', count)`. */
  tp: (base: string, count: number, vars?: TranslationVars) => string;
}

const english: Record<string, string> = en;

/** Used when a component renders outside the provider (e.g. isolated tests). */
export const fallbackI18n: I18nValue = {
  locale: 'en',
  setLocale: () => {},
  t: (key, vars) =>
    interpolate(resolveTranslation(english, english, key), vars),
  tp: (base, count, vars) =>
    interpolate(
      resolveTranslation(english, english, pluralKey(base, 'en', count)),
      { count, ...vars },
    ),
};

export const I18nContext = createContext<I18nValue>(fallbackI18n);

export function useI18n(): I18nValue {
  return useContext(I18nContext);
}
