import { useMemo } from 'react';
import { findAvailableSlots } from '../availabilityEngine';
import type { AvailableSlot } from '../availability.types';
import type { DemoProfile } from '../../users/user.types';
import { addDays } from '../../../shared/time/timeUtils';
import { useBookings } from '../../bookings/hooks/useBookings';

function getMonday(date: Date): Date {
  const d = new Date(date);
  const day = d.getDay();
  const diff = day === 0 ? -6 : 1 - day;
  d.setDate(d.getDate() + diff);
  d.setHours(0, 0, 0, 0);
  return d;
}

export interface WeekAvailability {
  weekStart: Date;
  days: Date[];
  slotsByDay: Map<string, AvailableSlot[]>;
  allSlots: AvailableSlot[];
}

export function useAvailability(
  user: DemoProfile,
  weekOffset: number = 0,
): WeekAvailability {
  const { getBookingsForUser } = useBookings();

  return useMemo(() => {
    const today = new Date();
    const baseMonday = getMonday(today);
    const weekStart = addDays(baseMonday, weekOffset * 7);

    const days: Date[] = [];
    for (let i = 0; i < 5; i++) {
      days.push(addDays(weekStart, i));
    }

    const weekEnd = addDays(weekStart, 4);
    weekEnd.setHours(23, 59, 59, 999);

    // Combine base busy intervals with booking intervals
    const userBookings = getBookingsForUser(user.id);
    const bookingIntervals = userBookings.map((booking) => ({
      start: booking.start,
      end: booking.end,
    }));

    const allBusyIntervals = [...user.busyIntervals, ...bookingIntervals];

    const allSlots = findAvailableSlots({
      participants: [{ id: user.id, name: user.name }],
      workingHours: user.workingHours,
      busyIntervals: allBusyIntervals,
      meetingDuration: 30,
      dateRange: { start: weekStart, end: weekEnd },
    });

    const slotsByDay = new Map<string, AvailableSlot[]>();
    for (const slot of allSlots) {
      const key = slot.start.toDateString();
      const existing = slotsByDay.get(key) ?? [];
      existing.push(slot);
      slotsByDay.set(key, existing);
    }

    return { weekStart, days, slotsByDay, allSlots };
  }, [user, weekOffset, getBookingsForUser]);
}
