import { useState } from 'react';
import { LocaleProvider } from '../shared/i18n/LocaleProvider';
import { UserProvider } from '../features/users/UserProvider';
import { Routes } from './routes';

export function App() {
  const [currentRoute, setCurrentRoute] = useState<'home' | 'availability'>('home');

  return (
    <LocaleProvider>
      <UserProvider>
        <Routes currentRoute={currentRoute} setCurrentRoute={setCurrentRoute} />
      </UserProvider>
    </LocaleProvider>
  );
}
