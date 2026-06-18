import type { TimeInterval } from '../../shared/time/time.types';

export interface CalendarEvent {
  id: string;
  summary: string;
  start: Date;
  end: Date;
  description?: string;
  location?: string;
}

export interface CalendarAvailability {
  busy: TimeInterval[];
  workingHours?: {
    start: string; // HH:mm
    end: string; // HH:mm
  };
}

export interface CalendarProvider {
  /**
   * Authenticate with the calendar provider
   */
  authenticate(): Promise<void>;

  /**
   * Get availability for a specific date range
   */
  getAvailability(
    startDate: Date,
    endDate: Date
  ): Promise<CalendarAvailability>;

  /**
   * Get events for a specific date range
   */
  getEvents(startDate: Date, endDate: Date): Promise<CalendarEvent[]>;

  /**
   * Check if authenticated
   */
  isAuthenticated(): boolean;

  /**
   * Sign out
   */
  signOut(): Promise<void>;
}
