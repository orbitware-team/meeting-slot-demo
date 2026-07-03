import type { Locale } from '../locale.types';
import { enUS } from './en-US';
import { esMX } from './es-MX';
import type { TranslationKeys } from './translation.types';

// Type assertion to ensure esMX has all required keys
const _typeCheck: TranslationKeys = esMX;
void _typeCheck; // Mark as intentionally unused

export const messages: Record<Locale, TranslationKeys> = {
  'en-US': enUS,
  'es-MX': esMX,
};
