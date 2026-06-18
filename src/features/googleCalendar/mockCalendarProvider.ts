import type {
  CalendarProvider,
  CalendarAvailability,
  CalendarEvent,
} from './calendarProvider.types';

/**
 * Mock calendar provider for testing and development
 * Simulates Google Calendar behavior without actual API calls
 */
export class MockCalendarProvider implements CalendarProvider {
  private authenticated = false;
  private mockEvents: CalendarEvent[] = [];

  constructor(initialEvents: CalendarEvent[] = []) {
    this.mockEvents = initialEvents;
  }

  async authenticate(): Promise<void> {
    // Simulate authentication delay
    await new Promise((resolve) => setTimeout(resolve, 500));
    this.authenticated = true;
  }

  async getAvailability(
    startDate: Date,
    endDate: Date
  ): Promise<CalendarAvailability> {
    if (!this.authenticated) {
      throw new Error('Not authenticated');
    }

    const events = await this.getEvents(startDate, endDate);
    const busy = events.map((event) => ({
      start: event.start,
      end: event.end,
    }));

    return {
      busy,
      workingHours: {
        start: '09:00',
        end: '17:00',
      },
    };
  }

  async getEvents(startDate: Date, endDate: Date): Promise<CalendarEvent[]> {
    if (!this.authenticated) {
      throw new Error('Not authenticated');
    }

    // Filter events within date range
    return this.mockEvents.filter(
      (event) => event.start >= startDate && event.end <= endDate
    );
  }

  isAuthenticated(): boolean {
    return this.authenticated;
  }

  async signOut(): Promise<void> {
    this.authenticated = false;
  }

  // Helper method to add mock events for testing
  addMockEvent(event: CalendarEvent): void {
    this.mockEvents.push(event);
  }

  // Helper method to clear mock events
  clearMockEvents(): void {
    this.mockEvents = [];
  }
}
