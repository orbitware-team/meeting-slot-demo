export type Locale = 'en-US' | 'es-MX';

export const SUPPORTED_LOCALES: Locale[] = ['en-US', 'es-MX'];

export const DEFAULT_LOCALE: Locale = 'es-MX';

export const LOCAL_STORAGE_KEY = 'meeting-slot-demo-locale';

export type TranslationFunction<T> = T extends string ? string : (params: T) => string;

export type TranslationKeys = {
  app: {
    title: string;
    subtitle: string;
  };
  common: {
    today: string;
    back: string;
    viewAvailability: string;
  };
  userSelector: {
    viewingAs: string;
    guest: string;
  };
  weekView: {
    weeklyAvailability: string;
    previousWeek: string;
    nextWeek: string;
    availableSlots: (count: number) => string;
  };
  calendar: {
    days: {
      sun: string;
      mon: string;
      tue: string;
      wed: string;
      thu: string;
      fri: string;
      sat: string;
    };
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
    busy: string;
  };
  localeSelector: {
    label: string;
    switchToEnglish: string;
    switchToSpanish: string;
  };
  booking: {
    bookFirstAvailable: string;
    confirmBooking: string;
    bookingSuccess: string;
    bookingSuccessMulti: (count: number) => string;
    noValidSlots: string;
    noValidSlotsMulti: (count: number) => string;
    selectedSlot: string;
    duration: string;
    timezone: string;
    cancel: string;
    resetAll: string;
    booked: string;
  };
  participants: {
    selectParticipants: string;
    selected: (count: number) => string;
    minRequired: string;
    maxReached: string;
    participants: string;
    availableFor: string;
  };
};
