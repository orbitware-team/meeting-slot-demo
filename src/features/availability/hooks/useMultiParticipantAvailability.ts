import { useMemo } from 'react';
import { findAvailableSlots } from '../availabilityEngine';
import type { AvailableSlot } from '../availability.types';
import type { DemoProfile } from '../../users/user.types';
import type { WorkingHours } from '../availability.types';
import type { TimeInterval } from '../../../shared/time/time.types';
import { addDays } from '../../../shared/time/timeUtils';

function getMonday(date: Date): Date {
  const d = new Date(date);
  const day = d.getDay();
  const diff = day === 0 ? -6 : 1 - day;
  d.setDate(d.getDate() + diff);
  d.setHours(0, 0, 0, 0);
  return d;
}

/**
 * Find the intersection of working hours for multiple participants
 */
export function findWorkingHoursIntersection(participants: DemoProfile[]): WorkingHours {
  if (participants.length === 0) {
    return { start: '09:00', end: '17:00', days: [1, 2, 3, 4, 5] };
  }

  // Find the latest start time (most restrictive)
  const startTimes = participants.map((p) => {
    const [hours, minutes] = p.workingHours.start.split(':').map(Number);
    return hours * 60 + minutes;
  });
  const maxStartMinutes = Math.max(...startTimes);
  const startHours = Math.floor(maxStartMinutes / 60);
  const startMinutes = maxStartMinutes % 60;
  const startStr = `${String(startHours).padStart(2, '0')}:${String(startMinutes).padStart(2, '0')}`;

  // Find the earliest end time (most restrictive)
  const endTimes = participants.map((p) => {
    const [hours, minutes] = p.workingHours.end.split(':').map(Number);
    return hours * 60 + minutes;
  });
  const minEndMinutes = Math.min(...endTimes);
  const endHours = Math.floor(minEndMinutes / 60);
  const endMinutes = minEndMinutes % 60;
  const endStr = `${String(endHours).padStart(2, '0')}:${String(endMinutes).padStart(2, '0')}`;

  // Find intersection of working days
  const allDays = participants.map((p) => p.workingHours.days);
  const commonDays = allDays[0].filter((day) => 
    allDays.every((days) => days.includes(day))
  );

  return {
    start: startStr,
    end: endStr,
    days: commonDays,
  };
}

export interface MultiParticipantAvailability {
  weekStart: Date;
  days: Date[];
  slotsByDay: Map<string, AvailableSlot[]>;
  allSlots: AvailableSlot[];
  selectedParticipants: DemoProfile[];
  workingHoursIntersection: WorkingHours;
}

export function useMultiParticipantAvailability(
  selectedParticipants: DemoProfile[],
  weekOffset: number = 0,
  additionalBusyIntervals: TimeInterval[] = [],
): MultiParticipantAvailability {
  return useMemo(() => {
    if (selectedParticipants.length === 0) {
      return {
        weekStart: new Date(),
        days: [],
        slotsByDay: new Map(),
        allSlots: [],
        selectedParticipants: [],
        workingHoursIntersection: { start: '09:00', end: '17:00', days: [1, 2, 3, 4, 5] },
      };
    }

    const today = new Date();
    const baseMonday = getMonday(today);
    const weekStart = addDays(baseMonday, weekOffset * 7);

    const days: Date[] = [];
    for (let i = 0; i < 5; i++) {
      days.push(addDays(weekStart, i));
    }

    const weekEnd = addDays(weekStart, 4);
    weekEnd.setHours(23, 59, 59, 999);

    // Combine all busy intervals from all participants
    const allBusyIntervals = selectedParticipants.flatMap((p) => p.busyIntervals);
    const combinedBusyIntervals = [...allBusyIntervals, ...additionalBusyIntervals];

    // Find intersection of working hours
    const workingHoursIntersection = findWorkingHoursIntersection(selectedParticipants);

    // If no common working days, return empty results
    if (workingHoursIntersection.days.length === 0) {
      return {
        weekStart,
        days,
        slotsByDay: new Map(),
        allSlots: [],
        selectedParticipants,
        workingHoursIntersection,
      };
    }

    const allSlots = findAvailableSlots({
      participants: selectedParticipants.map((p) => ({ id: p.id, name: p.name })),
      workingHours: workingHoursIntersection,
      busyIntervals: combinedBusyIntervals,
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

    return {
      weekStart,
      days,
      slotsByDay,
      allSlots,
      selectedParticipants,
      workingHoursIntersection,
    };
  }, [selectedParticipants, weekOffset, additionalBusyIntervals]);
}
