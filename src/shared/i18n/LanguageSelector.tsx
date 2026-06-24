import { useLocale } from './useLocale';
import { useTranslations } from './useTranslations';
import type { Locale } from './locale.types';

export function LanguageSelector() {
  const { locale, setLocale } = useLocale();
  const t = useTranslations();

  const handleLocaleChange = (newLocale: Locale) => {
    setLocale(newLocale);
  };

  return (
    <div className="language-selector">
      <span className="language-selector__label">{t.locale.select}:</span>
      <div className="language-selector__options">
        <LocaleButton
          locale="es-MX"
          label={t.locale.spanish}
          isActive={locale === 'es-MX'}
          onClick={() => handleLocaleChange('es-MX')}
        />
        <LocaleButton
          locale="en-US"
          label={t.locale.english}
          isActive={locale === 'en-US'}
          onClick={() => handleLocaleChange('en-US')}
        />
      </div>
    </div>
  );
}

interface LocaleButtonProps {
  locale: Locale;
  label: string;
  isActive: boolean;
  onClick: () => void;
}

function LocaleButton({ locale, label, isActive, onClick }: LocaleButtonProps) {
  return (
    <button
      className={`locale-btn ${isActive ? 'locale-btn--active' : ''}`}
      onClick={onClick}
      aria-pressed={isActive}
      aria-label={`Switch to ${locale === 'es-MX' ? 'Spanish' : 'English'}`}
    >
      {label}
    </button>
  );
}
