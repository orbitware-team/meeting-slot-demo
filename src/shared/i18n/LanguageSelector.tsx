import { useLocale } from './useLocale';
import { useTranslations } from './useTranslations';
import { LOCALES } from './locale.types';

export function LanguageSelector() {
  const { locale, setLocale } = useLocale();
  const t = useTranslations();

  return (
    <div className="language-selector">
      <label htmlFor="locale-select" className="language-selector__label">
        {t.languageSelector}
      </label>
      <select
        id="locale-select"
        value={locale}
        onChange={(e) => setLocale(e.target.value as 'en-US' | 'es-MX')}
        className="language-selector__select"
        aria-label={t.languageSelectorAria}
      >
        {LOCALES.map((loc) => (
          <option key={loc} value={loc}>
            {loc === 'en-US' ? 'EN' : 'ES'}
          </option>
        ))}
      </select>
    </div>
  );
}
