import { WeekView, UserSelector } from '../features/availability/components';

type Route = 'home' | 'availability';

interface RoutesProps {
  currentRoute: Route;
  setCurrentRoute: (route: Route) => void;
}

export function Routes({ currentRoute, setCurrentRoute }: RoutesProps) {
  switch (currentRoute) {
    case 'home':
      return (
        <div className="home-page">
          <h1>Meeting Slot Demo</h1>
          <p className="home-subtitle">
            Find the perfect meeting time — no collisions, no hassle.
          </p>
          <button className="primary-btn" onClick={() => setCurrentRoute('availability')}>
            View Availability
          </button>
        </div>
      );
    case 'availability':
      return (
        <div className="availability-page">
          <header className="availability-header">
            <button className="back-btn" onClick={() => setCurrentRoute('home')}>
              &larr; Back
            </button>
            <h1>Weekly Availability</h1>
          </header>
          <UserSelector />
          <WeekView />
        </div>
      );
    default:
      return <div>Not found</div>;
  }
}
