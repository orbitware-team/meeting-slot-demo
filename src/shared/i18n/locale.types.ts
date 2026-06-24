export type Locale = 'en-US' | 'es-MX';

export const DEFAULT_LOCALE: Locale = 'es-MX';
export const SUPPORTED_LOCALES: Locale[] = ['en-US', 'es-MX'];
export const STORAGE_KEY = 'meeting-slot-demo-locale';

export interface TranslationMessages {
  // App
  app: {
    title: string;
    subtitle: string;
    viewAvailability: string;
    bookMeeting: string;
  };

  // Navigation
  nav: {
    back: string;
    weeklyAvailability: string;
    bookMeeting: string;
  };

  // User
  user: {
    viewingAs: string;
    guest: string;
    selectParticipants: string;
    selectedParticipants: string;
    minParticipants: string;
    maxParticipants: string;
  };

  // Calendar
  calendar: {
    previousWeek: string;
    nextWeek: string;
    today: string;
    busy: string;
    availableSlots: string;
    availableSlot: string;
    bookFirstSlot: string;
    noAvailableSlots: string;
    bookingSuccess: string;
    bookingCancelled: string;
    bookingsCleared: string;
    confirmBooking: string;
    cancel: string;
    book: string;
    selectedSlot: string;
    duration: string;
    timezone: string;
    clearBookings: string;
    booked: string;
    participants: string;
    meetingFor: string;
    noCommonSlots: string;
  };

  // Days
  days: {
    mon: string;
    tue: string;
    wed: string;
    thu: string;
    fri: string;
    sat: string;
    sun: string;
  };

  // Months
  months: {
    jan: string;
    feb: string;
    mar: string;
    apr: string;
    may: string;
    jun: string;
    jul: string;
    aug: string;
    sep: string;
    oct: string;
    nov: string;
    dec: string;
  };

  // Locale selector
  locale: {
    select: string;
    english: string;
    spanish: string;
  };
}

// Type guard to ensure es-MX has all required keys
export type StrictTranslationMessages<T extends TranslationMessages> = T;
