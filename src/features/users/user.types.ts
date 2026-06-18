import type { WorkingHours } from '../availability/availability.types';
import type { TimeInterval } from '../../shared/time/time.types';

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  avatar: string; // initials or emoji
  timezone: string;
  workingHours: WorkingHours;
}

export interface DemoProfile extends UserProfile {
  busyIntervals: TimeInterval[];
}
