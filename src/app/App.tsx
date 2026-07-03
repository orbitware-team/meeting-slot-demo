import { useState } from 'react';
import { UserProvider } from '../features/users/UserProvider';
import { BookingProvider } from '../features/bookings/BookingProvider';
import { LocaleProvider } from '../shared/i18n/LocaleProvider';
import { Routes } from './routes';

export function App() {
  const [currentRoute, setCurrentRoute] = useState<'home' | 'availability'>('home');

  return (
    <LocaleProvider>
      <UserProvider>
        <BookingProvider>
          <Routes currentRoute={currentRoute} setCurrentRoute={setCurrentRoute} />
        </BookingProvider>
      </UserProvider>
    </LocaleProvider>
  );
}
