import { useState, useEffect, useMemo, type ReactNode } from 'react';
import type { Locale } from './locale.types';
import { DEFAULT_LOCALE, LOCAL_STORAGE_KEY } from './locale.types';
import { messages } from './messages';
import { LocaleContext } from './localeContext';

interface LocaleProviderProps {
  children: ReactNode;
}

export function LocaleProvider({ children }: LocaleProviderProps) {
  const [locale, setLocaleState] = useState<Locale>(() => {
    if (typeof window === 'undefined') return DEFAULT_LOCALE;
    
    try {
      const saved = localStorage.getItem(LOCAL_STORAGE_KEY);
      if (saved && (saved === 'en-US' || saved === 'es-MX')) {
        return saved as Locale;
      }
    } catch (e) {
      console.warn('Failed to read locale from localStorage:', e);
    }
    
    return DEFAULT_LOCALE;
  });

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  const setLocale = (newLocale: Locale) => {
    setLocaleState(newLocale);
    
    try {
      localStorage.setItem(LOCAL_STORAGE_KEY, newLocale);
    } catch (e) {
      console.warn('Failed to save locale to localStorage:', e);
    }
  };

  const value = useMemo(
    () => ({
      locale,
      setLocale,
      messages: messages[locale],
    }),
    [locale],
  );

  return <LocaleContext value={value}>{children}</LocaleContext>;
}
