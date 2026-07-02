import { createContext } from 'react';
import type { Locale, TranslationKeys } from './locale.types';

export interface LocaleContextValue {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  messages: TranslationKeys;
}

export const LocaleContext = createContext<LocaleContextValue | null>(null);
