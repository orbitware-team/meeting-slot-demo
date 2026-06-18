import { useState } from 'react';
import { Routes } from './routes';

export function App() {
  const [currentRoute, setCurrentRoute] = useState<'home' | 'availability'>('home');

  return <Routes currentRoute={currentRoute} setCurrentRoute={setCurrentRoute} />;
}
