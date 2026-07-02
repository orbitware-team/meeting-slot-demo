import { WeekView, UserSelector } from '../features/availability/components';
import { useTranslations } from '../shared/i18n/useTranslations';
import { LocaleSelector } from '../shared/i18n/components/LocaleSelector';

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
            {t.common.viewAvailability}
          </button>
        </div>
      );
    case 'availability':
      return (
        <div className="availability-page">
          <header className="availability-header">
            <button className="back-btn" onClick={() => setCurrentRoute('home')}>
              &larr; {t.common.back}
            </button>
            <h1>{t.weekView.weeklyAvailability}</h1>
            <LocaleSelector />
          </header>
          <UserSelector />
          <WeekView />
        </div>
      );
    default:
      return <div>Not found</div>;
  }
}
