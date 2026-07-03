import { useContext } from 'react';
import { LocaleContext } from './LocaleProvider';
import type { Locale } from './locale.types';

export function useLocale(): { locale: Locale; setLocale: (locale: Locale) => void } {
  const context = useContext(LocaleContext);
  if (!context) {
    throw new Error('useLocale must be used within a LocaleProvider');
  }
  return context;
}
