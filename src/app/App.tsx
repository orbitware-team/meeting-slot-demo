import { useState } from 'react';
import { UserProvider } from '../features/users/UserProvider';
import { Routes } from './routes';

export function App() {
  const [currentRoute, setCurrentRoute] = useState<'home' | 'availability'>('home');

  return (
    <UserProvider>
      <Routes currentRoute={currentRoute} setCurrentRoute={setCurrentRoute} />
    </UserProvider>
  );
}
