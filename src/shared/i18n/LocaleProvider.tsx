import { createContext, useEffect, useState, type ReactNode } from 'react';
import type { Locale } from './locale.types';
import { DEFAULT_LOCALE, STORAGE_KEY } from './locale.types';
import { messages } from './messages';

interface LocaleContextValue {
  locale: Locale;
  setLocale: (locale: Locale) => void;
}

export const LocaleContext = createContext<LocaleContextValue | null>(null);

interface LocaleProviderProps {
  children: ReactNode;
}

export function LocaleProvider({ children }: LocaleProviderProps) {
  // Initialize state from localStorage synchronously
  const getInitialLocale = (): Locale => {
    const savedLocale = localStorage.getItem(STORAGE_KEY) as Locale | null;
    if (savedLocale && (savedLocale === 'en-US' || savedLocale === 'es-MX')) {
      return savedLocale;
    }
    return DEFAULT_LOCALE;
  };

  const [locale, setLocaleState] = useState<Locale>(getInitialLocale);

  useEffect(() => {
    // Persist locale to localStorage
    localStorage.setItem(STORAGE_KEY, locale);

    // Update document lang attribute
    document.documentElement.lang = locale;

    // Update document title
    document.title = messages[locale].appTitle;
  }, [locale]);

  const setLocale = (newLocale: Locale) => {
    setLocaleState(newLocale);
  };

  return (
    <LocaleContext.Provider value={{ locale, setLocale }}>
      {children}
    </LocaleContext.Provider>
  );
}
