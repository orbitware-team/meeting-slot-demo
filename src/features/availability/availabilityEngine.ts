import { z } from 'zod';
import type {
  AvailabilityRequest,
  AvailableSlot,
} from './availability.types';
import type { TimeInterval } from '../../shared/time/time.types';
import { addMinutes, isOverlapping } from '../../shared/time/timeUtils';

// Validation schema for availability request
export const AvailabilityRequestSchema = z.object({
  participants: z.array(z.object({ id: z.string(), name: z.string() })).min(1),
  workingHours: z.object({
    start: z.string().regex(/^\d{2}:\d{2}$/),
    end: z.string().regex(/^\d{2}:\d{2}$/),
    days: z.array(z.number().min(0).max(6)).min(1),
  }),
  busyIntervals: z.array(
    z.object({
      start: z.date(),
      end: z.date(),
    })
  ),
  meetingDuration: z.number().positive(),
  bufferRules: z
    .object({
      beforeMinutes: z.number().min(0),
      afterMinutes: z.number().min(0),
    })
    .optional(),
  dateRange: z.object({
    start: z.date(),
    end: z.date(),
  }),
});

/**
 * Pure business logic to find available meeting slots
 * Not tied to React or any external calendar provider
 */
export function findAvailableSlots(request: AvailabilityRequest): AvailableSlot[] {
  // Validate input
  const validatedRequest = AvailabilityRequestSchema.parse(request);

  const {
    participants,
    workingHours,
    busyIntervals,
    meetingDuration,
    bufferRules = { beforeMinutes: 0, afterMinutes: 0 },
    dateRange,
  } = validatedRequest;

  const slots: AvailableSlot[] = [];
  const participantIds = participants.map((p) => p.id);

  const [startHour, startMinute] = workingHours.start.split(':').map(Number);
  const [endHour, endMinute] = workingHours.end.split(':').map(Number);

  const startDate = new Date(dateRange.start);
  startDate.setHours(0, 0, 0, 0);

  const endDate = new Date(dateRange.end);
  endDate.setHours(23, 59, 59, 999);

  const currentDay = new Date(startDate);

  while (currentDay <= endDate) {
    const dayOfWeek = currentDay.getDay();

    if (workingHours.days.includes(dayOfWeek)) {
      let slotStart = new Date(currentDay);
      slotStart.setHours(startHour, startMinute, 0, 0);

      const slotEnd = new Date(currentDay);
      slotEnd.setHours(endHour, endMinute, 0, 0);

      // Generate candidate slots in 15-minute increments within working hours
      while (addMinutes(slotStart, meetingDuration) <= slotEnd) {
        const slotWithBuffer: TimeInterval = {
          start: addMinutes(slotStart, -bufferRules.beforeMinutes),
          end: addMinutes(slotStart, meetingDuration + bufferRules.afterMinutes),
        };

        const hasConflict = busyIntervals.some((busy) =>
          isOverlapping(slotWithBuffer, busy)
        );

        if (!hasConflict) {
          slots.push({
            start: new Date(slotStart),
            end: addMinutes(slotStart, meetingDuration),
            participants: participantIds,
          });
        }

        slotStart = addMinutes(slotStart, 15);
      }
    }

    // Move to next day
    currentDay.setDate(currentDay.getDate() + 1);
  }

  return slots;
}

/**
 * Find available slots for a specific date
 */
export function findAvailableSlotsForDate(
  request: AvailabilityRequest,
  date: Date
): AvailableSlot[] {
  const dateRange = {
    start: new Date(date),
    end: new Date(date),
  };
  dateRange.end.setHours(23, 59, 59, 999);

  return findAvailableSlots({
    ...request,
    dateRange,
  });
}
