import { useContext } from 'react';
import { UserContext } from './userContext';
import type { UserContextValue } from './userContext';

export type { UserContextValue };

export function useUser(): UserContextValue {
  const ctx = useContext(UserContext);
  if (!ctx) throw new Error('useUser must be used within UserProvider');
  return ctx;
}
