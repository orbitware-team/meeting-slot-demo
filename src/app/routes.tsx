import { WeekView, UserSelector } from '../features/availability/components';
import { LanguageSelector } from '../shared/i18n';
import { useTranslations } from '../shared/i18n';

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
          <LanguageSelector />
          <h1>{t.appTitle}</h1>
          <p className="home-subtitle">
            {t.appSubtitle}
          </p>
          <button className="primary-btn" onClick={() => setCurrentRoute('availability')}>
            {t.viewAvailability}
          </button>
        </div>
      );
    case 'availability':
      return (
        <div className="availability-page">
          <header className="availability-header">
            <button className="back-btn" onClick={() => setCurrentRoute('home')}>
              &larr; {t.back}
            </button>
            <h1>{t.weeklyAvailability}</h1>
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
