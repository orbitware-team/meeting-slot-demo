import { useState, useMemo, type ReactNode } from 'react';
import type { DemoProfile } from './user.types';
import { getDemoProfiles, createGuestProfile } from './demoProfiles';
import { UserContext } from './userContext';

export function UserProvider({ children }: { children: ReactNode }) {
  const demoProfiles = useMemo(() => getDemoProfiles(), []);
  const guestProfile = useMemo(() => createGuestProfile(), []);
  const [currentUser, setCurrentUser] = useState<DemoProfile>(guestProfile);

  const value = useMemo(
    () => ({ currentUser, setCurrentUser, demoProfiles, guestProfile }),
    [currentUser, demoProfiles, guestProfile],
  );

  return <UserContext value={value}>{children}</UserContext>;
}
