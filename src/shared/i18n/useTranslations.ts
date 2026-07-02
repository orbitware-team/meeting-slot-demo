import { useLocale } from './useLocale';

export function useTranslations() {
  const { messages } = useLocale();
  return messages;
}
