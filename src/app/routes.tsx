type Route = 'home' | 'availability';

interface RoutesProps {
  currentRoute: Route;
  setCurrentRoute: (route: Route) => void;
}

export function Routes({ currentRoute, setCurrentRoute }: RoutesProps) {
  switch (currentRoute) {
    case 'home':
      return (
        <div>
          <h1>Meeting Slot Demo</h1>
          <button onClick={() => setCurrentRoute('availability')}>
            Go to Availability
          </button>
        </div>
      );
    case 'availability':
      return (
        <div>
          <h1>Availability</h1>
          <button onClick={() => setCurrentRoute('home')}>Back to Home</button>
        </div>
      );
    default:
      return <div>Not found</div>;
  }
}
