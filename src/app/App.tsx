import { useState } from 'react';
import { LocaleProvider } from '../shared/i18n/LocaleProvider';
import { UserProvider } from '../features/users/UserProvider';
import { BookingProvider } from '../features/booking/BookingProvider';
import { Routes } from './routes';

export function App() {
  const [currentRoute, setCurrentRoute] = useState<'home' | 'availability' | 'meeting'>('home');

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
