import type { TranslationKeys } from '../locale.types';

export const enUS: TranslationKeys = {
  app: {
    title: 'Meeting Slot Demo',
    subtitle: 'Find the perfect meeting time — no collisions, no hassle.',
  },
  common: {
    today: 'Today',
    back: 'Back',
    viewAvailability: 'View Availability',
  },
  userSelector: {
    viewingAs: 'Viewing as:',
    guest: 'Guest',
  },
  weekView: {
    weeklyAvailability: 'Weekly Availability',
    previousWeek: 'Previous week',
    nextWeek: 'Next week',
    availableSlots: (count: number) => {
      return count === 1 ? '1 available slot this week' : `${count} available slots this week`;
    },
  },
  calendar: {
    days: {
      sun: 'Sun',
      mon: 'Mon',
      tue: 'Tue',
      wed: 'Wed',
      thu: 'Thu',
      fri: 'Fri',
      sat: 'Sat',
    },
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
    busy: 'Busy',
  },
  localeSelector: {
    label: 'Language',
    switchToEnglish: 'Switch to English',
    switchToSpanish: 'Switch to Spanish',
  },
  booking: {
    bookFirstAvailable: 'Book first available',
    confirmBooking: 'Confirm Booking',
    bookingSuccess: 'Time slot booked successfully.',
    bookingSuccessMulti: (count: number) => `Meeting booked successfully with ${count} participants.`,
    noValidSlots: 'No available slots with at least 1 hour advance notice.',
    noValidSlotsMulti: (count: number) => `No available slots for all ${count} participants with at least 1 hour advance notice.`,
    selectedSlot: 'Selected Slot',
    duration: 'Duration',
    timezone: 'Timezone',
    cancel: 'Cancel',
    resetAll: 'Reset All Bookings',
    booked: 'Booked',
  },
  participants: {
    selectParticipants: 'Select Participants',
    selected: (count: number) => {
      return count === 1 ? '1 participant selected' : `${count} participants selected`;
    },
    minRequired: 'At least 1 participant required',
    maxReached: 'Maximum 4 participants',
    participants: 'Participants',
    availableFor: 'Available for',
  },
};
