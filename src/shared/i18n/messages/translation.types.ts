export interface TranslationKeys {
  // App title
  appTitle: string;
  appSubtitle: string;
  
  // Navigation
  viewAvailability: string;
  back: string;
  weeklyAvailability: string;
  
  // User selector
  viewingAs: string;
  guestName: string;
  
  // Week view
  previousWeek: string;
  nextWeek: string;
  today: string;
  availableSlots: string;
  
  // Calendar
  busy: string;
  booked: string;
  
  // Weekday names (short)
  weekdays: {
    sun: string;
    mon: string;
    tue: string;
    wed: string;
    thu: string;
    fri: string;
    sat: string;
  };
  
  // Month names (short)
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
  
  // Language selector
  languageSelector: string;
  languageSelectorAria: string;
  
  // Booking
  bookEarliestSlot: string;
  bookingConfirmation: string;
  cancel: string;
  confirm: string;
  bookingFor: string;
  date: string;
  time: string;
  duration: string;
  timezone: string;
  bookingSuccess: string;
  noAvailableSlots: string;
  clearBookings: string;
  clearBookingsConfirm: string;
  minutes: string;
  selectParticipants: string;
  selectParticipantsSubtitle: string;
  participantSelected: string;
  participantsSelected: string;
}
