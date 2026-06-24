import { useLocale } from './useLocale';
import type { TranslationMessages } from './locale.types';

export function useTranslations(): TranslationMessages {
  const { messages } = useLocale();
  return messages;
}
