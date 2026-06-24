import { useState, useEffect, useMemo, type ReactNode } from 'react';
import type { Locale, TranslationMessages } from './locale.types';
import { DEFAULT_LOCALE, STORAGE_KEY } from './locale.types';
import { enUSMessages } from './messages/en-US';
import { esMXMessages } from './messages/es-MX';
import { LocaleContext } from './localeContext';

const MESSAGES: Record<Locale, TranslationMessages> = {
  'en-US': enUSMessages,
  'es-MX': esMXMessages,
};

interface LocaleProviderProps {
  children: ReactNode;
}

export function LocaleProvider({ children }: LocaleProviderProps) {
  const [locale, setLocaleState] = useState<Locale>(() => {
    // Initialize from localStorage or use default
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved && (saved === 'en-US' || saved === 'es-MX')) {
        return saved as Locale;
      }
    }
    return DEFAULT_LOCALE;
  });

  const setLocale = (newLocale: Locale) => {
    setLocaleState(newLocale);
    // Save to localStorage
    if (typeof window !== 'undefined') {
      localStorage.setItem(STORAGE_KEY, newLocale);
    }
  };

  // Update document.documentElement.lang and title when locale changes
  useEffect(() => {
    if (typeof window !== 'undefined') {
      document.documentElement.lang = locale;
      document.title = MESSAGES[locale].app.title;
    }
  }, [locale]);

  const messages = useMemo(() => MESSAGES[locale], [locale]);

  const value = useMemo(
    () => ({ locale, setLocale, messages }),
    [locale, messages]
  );

  return <LocaleContext value={value}>{children}</LocaleContext>;
}
