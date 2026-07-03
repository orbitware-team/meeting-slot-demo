import type { TranslationKeys } from './translation.types';

export const enUS: TranslationKeys = {
  // App title
  appTitle: 'Meeting Slot Demo',
  appSubtitle: 'Find the perfect meeting time — no collisions, no hassle.',
  
  // Navigation
  viewAvailability: 'View Availability',
  back: 'Back',
  weeklyAvailability: 'Weekly Availability',
  
  // User selector
  viewingAs: 'Viewing as:',
  guestName: 'Guest',
  
  // Week view
  previousWeek: 'Previous week',
  nextWeek: 'Next week',
  today: 'Today',
  availableSlots: '{count} available slot{plural, one {} other {s}} this week',
  
  // Calendar
  busy: 'Busy',
  booked: 'Booked',
  
  // Weekday names (short)
  weekdays: {
    sun: 'Sun',
    mon: 'Mon',
    tue: 'Tue',
    wed: 'Wed',
    thu: 'Thu',
    fri: 'Fri',
    sat: 'Sat',
  },
  
  // Month names (short)
  months: {
    jan: 'Jan',
    feb: 'Feb',
    mar: 'Mar',
    apr: 'Apr',
    may: 'May',
    jun: 'Jun',
    jul: 'Jul',
    aug: 'Aug',
    sep: 'Sep',
    oct: 'Oct',
    nov: 'Nov',
    dec: 'Dec',
  },
  
  // Language selector
  languageSelector: 'Language',
  languageSelectorAria: 'Select language',
  
  // Booking
  bookEarliestSlot: 'Book earliest available slot',
  bookingConfirmation: 'Confirm Booking',
  cancel: 'Cancel',
  confirm: 'Confirm',
  bookingFor: 'Booking for',
  date: 'Date',
  time: 'Time',
  duration: 'Duration',
  timezone: 'Timezone',
  bookingSuccess: 'Time slot booked successfully.',
  noAvailableSlots: 'No available slots with at least one hour of lead time.',
  clearBookings: 'Clear all bookings',
  clearBookingsConfirm: 'Are you sure you want to clear all bookings?',
  minutes: 'minutes',
  selectParticipants: 'Select Participants',
  selectParticipantsSubtitle: 'Choose who will attend this meeting',
  participantSelected: 'participant selected',
  participantsSelected: 'participants selected',
};
