import { WeekView, UserSelector } from '../features/availability/components';
import { LanguageSelector } from '../shared/i18n/LanguageSelector';
import { useTranslations } from '../shared/i18n/useTranslations';

type Route = 'home' | 'availability';

interface RoutesProps {
  currentRoute: Route;
  setCurrentRoute: (route: Route) => void;
}

export function Routes({ currentRoute, setCurrentRoute }: RoutesProps) {
  const t = useTranslations();

  switch (currentRoute) {
    case 'home':
      return (
        <div className="home-page">
          <h1>{t.app.title}</h1>
          <p className="home-subtitle">
            {t.app.subtitle}
          </p>
          <button className="primary-btn" onClick={() => setCurrentRoute('availability')}>
            {t.app.viewAvailability}
          </button>
        </div>
      );
    case 'availability':
      return (
        <div className="availability-page">
          <header className="availability-header">
            <button className="back-btn" onClick={() => setCurrentRoute('home')}>
              &larr; {t.nav.back}
            </button>
            <h1>{t.nav.weeklyAvailability}</h1>
            <LanguageSelector />
          </header>
          <UserSelector />
          <WeekView />
        </div>
      );
    default:
      return <div>Not found</div>;
  }
}
