import { useLocale } from '../useLocale';
import { useTranslations } from '../useTranslations';

export function LocaleSelector() {
  const { locale, setLocale } = useLocale();
  const t = useTranslations();

  const currentLabel = locale === 'en-US' ? 'EN' : 'ES';
  const otherLocale = locale === 'en-US' ? 'es-MX' : 'en-US';
  const switchLabel = locale === 'en-US' ? t.localeSelector.switchToSpanish : t.localeSelector.switchToEnglish;

  return (
    <button
      className="locale-selector"
      onClick={() => setLocale(otherLocale)}
      aria-label={switchLabel}
      title={switchLabel}
    >
      <span className="locale-selector__label">{t.localeSelector.label}</span>
      <span className="locale-selector__current">{currentLabel}</span>
    </button>
  );
}
