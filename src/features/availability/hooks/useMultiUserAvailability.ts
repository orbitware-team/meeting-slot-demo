import { useMemo } from 'react';
import { findMultiUserAvailableSlots } from '../multiUserAvailabilityEngine';
import type { AvailableSlot } from '../availability.types';
import type { DemoProfile } from '../../users/user.types';
import type { Booking } from '../../bookings/booking.types';
import { addDays } from '../../../shared/time/timeUtils';

function getMonday(date: Date): Date {
  const d = new Date(date);
  const day = d.getDay();
  const diff = day === 0 ? -6 : 1 - day;
  d.setDate(d.getDate() + diff);
  d.setHours(0, 0, 0, 0);
  return d;
}

export interface MultiUserWeekAvailability {
  weekStart: Date;
  days: Date[];
  slotsByDay: Map<string, AvailableSlot[]>;
  allSlots: AvailableSlot[];
  participantCount: number;
}

/**
 * Hook to calculate availability for multiple users
 * Returns slots where ALL selected users are available
 */
export function useMultiUserAvailability(
  users: DemoProfile[],
  bookings: Booking[],
  weekOffset: number = 0,
  meetingDuration: number = 30
): MultiUserWeekAvailability {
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

    const allSlots = findMultiUserAvailableSlots(
      users,
      bookings,
      meetingDuration,
      { start: weekStart, end: weekEnd }
    );

    const slotsByDay = new Map<string, AvailableSlot[]>();
    for (const slot of allSlots) {
      const key = slot.start.toDateString();
      const existing = slotsByDay.get(key) ?? [];
      existing.push(slot);
      slotsByDay.set(key, existing);
    }

    return {
      weekStart,
      days,
      slotsByDay,
      allSlots,
      participantCount: users.length,
    };
  }, [users, bookings, weekOffset, meetingDuration]);
}
