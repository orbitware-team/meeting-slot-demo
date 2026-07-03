import { useLocale } from './useLocale';
import { messages } from './messages';
import type { TranslationKeys } from './messages/translation.types';

export function useTranslations(): TranslationKeys {
  const { locale } = useLocale();
  return messages[locale];
}
