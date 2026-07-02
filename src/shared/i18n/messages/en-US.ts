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
};
