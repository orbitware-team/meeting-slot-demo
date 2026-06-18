import { createContext } from 'react';
import type { DemoProfile } from './user.types';

export interface UserContextValue {
  currentUser: DemoProfile;
  setCurrentUser: (user: DemoProfile) => void;
  demoProfiles: DemoProfile[];
  guestProfile: DemoProfile;
}

export const UserContext = createContext<UserContextValue | null>(null);
