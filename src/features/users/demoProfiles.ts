import type { DemoProfile } from './user.types';
import { addDays } from '../../shared/time/timeUtils';

function getMonday(referenceDate: Date): Date {
  const d = new Date(referenceDate);
  const day = d.getDay();
  const diff = day === 0 ? -6 : 1 - day;
  d.setDate(d.getDate() + diff);
  d.setHours(0, 0, 0, 0);
  return d;
}

function makeEvent(dayOffset: number, startHour: number, startMin: number, endHour: number, endMin: number, monday: Date) {
  const day = addDays(monday, dayOffset);
  const start = new Date(day);
  start.setHours(startHour, startMin, 0, 0);
  const end = new Date(day);
  end.setHours(endHour, endMin, 0, 0);
  return { start, end };
}

export function getDemoProfiles(): DemoProfile[] {
  const monday = getMonday(new Date());

  return [
    {
      id: 'demo-alice',
      name: 'Alice Chen',
      email: 'alice@demo.meeting-slot.app',
      avatar: 'AC',
      timezone: 'America/New_York',
      workingHours: { start: '09:00', end: '17:00', days: [1, 2, 3, 4, 5] },
      busyIntervals: [
        makeEvent(0, 10, 0, 11, 0, monday),  // Mon 10-11
        makeEvent(0, 14, 0, 15, 0, monday),  // Mon 14-15
        makeEvent(1, 9, 0, 10, 30, monday),  // Tue 9-10:30
        makeEvent(1, 13, 0, 14, 0, monday),  // Tue 13-14
        makeEvent(2, 11, 0, 12, 0, monday),  // Wed 11-12
        makeEvent(2, 15, 0, 16, 30, monday), // Wed 15-16:30
        makeEvent(3, 9, 30, 10, 30, monday), // Thu 9:30-10:30
        makeEvent(3, 14, 0, 15, 30, monday), // Thu 14-15:30
        makeEvent(4, 10, 0, 11, 30, monday), // Fri 10-11:30
        makeEvent(4, 13, 0, 14, 0, monday),  // Fri 13-14
      ],
    },
    {
      id: 'demo-bob',
      name: 'Bob Martinez',
      email: 'bob@demo.meeting-slot.app',
      avatar: 'BM',
      timezone: 'America/Chicago',
      workingHours: { start: '08:00', end: '16:00', days: [1, 2, 3, 4, 5] },
      busyIntervals: [
        makeEvent(0, 8, 0, 9, 0, monday),    // Mon 8-9
        makeEvent(0, 11, 0, 12, 0, monday),  // Mon 11-12
        makeEvent(1, 10, 0, 11, 0, monday),  // Tue 10-11
        makeEvent(1, 14, 0, 15, 30, monday), // Tue 14-15:30
        makeEvent(2, 8, 30, 9, 30, monday),  // Wed 8:30-9:30
        makeEvent(2, 13, 0, 14, 0, monday),  // Wed 13-14
        makeEvent(3, 10, 0, 12, 0, monday),  // Thu 10-12
        makeEvent(4, 9, 0, 10, 0, monday),   // Fri 9-10
        makeEvent(4, 14, 0, 15, 0, monday),  // Fri 14-15
      ],
    },
    {
      id: 'demo-carol',
      name: 'Carol Wu',
      email: 'carol@demo.meeting-slot.app',
      avatar: 'CW',
      timezone: 'America/Los_Angeles',
      workingHours: { start: '10:00', end: '18:00', days: [1, 2, 3, 4, 5] },
      busyIntervals: [
        makeEvent(0, 10, 0, 11, 0, monday),  // Mon 10-11
        makeEvent(0, 15, 0, 16, 0, monday),  // Mon 15-16
        makeEvent(1, 11, 0, 12, 30, monday), // Tue 11-12:30
        makeEvent(2, 10, 0, 11, 0, monday),  // Wed 10-11
        makeEvent(2, 14, 0, 15, 0, monday),  // Wed 14-15
        makeEvent(3, 12, 0, 13, 0, monday),  // Thu 12-13
        makeEvent(3, 16, 0, 17, 30, monday), // Thu 16-17:30
        makeEvent(4, 11, 0, 12, 0, monday),  // Fri 11-12
        makeEvent(4, 15, 0, 16, 30, monday), // Fri 15-16:30
      ],
    },
  ];
}

export function createGuestProfile(): DemoProfile {
  return {
    id: 'guest',
    name: 'Guest',
    email: '',
    avatar: 'G',
    timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
    workingHours: { start: '09:00', end: '17:00', days: [1, 2, 3, 4, 5] },
    busyIntervals: [],
  };
}
