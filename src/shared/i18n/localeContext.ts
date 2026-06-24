import { createContext } from 'react';
import type { Locale, TranslationMessages } from './locale.types';

export interface LocaleContextValue {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  messages: TranslationMessages;
}

export const LocaleContext = createContext<LocaleContextValue | null>(null);
