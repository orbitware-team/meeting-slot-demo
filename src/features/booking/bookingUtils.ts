import type { AvailableSlot } from '../availability/availability.types';
import type { TimeInterval } from '../../shared/time/time.types';

/**
 * Minimum advance booking time in minutes (1 hour)
 */
export const MINIMUM_ADVANCE_BOOKING_MINUTES = 60;

/**
 * Get the current time for booking calculations.
 * This function is centralized to allow deterministic testing.
 */
export function getCurrentTimeForBooking(): Date {
  return new Date();
}

/**
 * Get the minimum allowed booking time (now + minimum advance)
 */
export function getMinimumBookingTime(now: Date = getCurrentTimeForBooking()): Date {
  return new Date(now.getTime() + MINIMUM_ADVANCE_BOOKING_MINUTES * 60 * 1000);
}

/**
 * Check if a slot meets the minimum advance booking requirement
 */
export function meetsMinimumAdvanceRequirement(
  slotStart: Date,
  now: Date = getCurrentTimeForBooking()
): boolean {
  const minimumTime = getMinimumBookingTime(now);
  return slotStart.getTime() >= minimumTime.getTime();
}

/**
 * Filter slots to only those that meet the minimum advance booking requirement
 */
export function filterSlotsByMinimumAdvance(
  slots: AvailableSlot[],
  now: Date = getCurrentTimeForBooking()
): AvailableSlot[] {
  return slots.filter((slot) => meetsMinimumAdvanceRequirement(slot.start, now));
}

/**
 * Find the earliest available slot that meets the minimum advance requirement
 */
export function findEarliestAvailableSlot(
  slots: AvailableSlot[],
  now: Date = getCurrentTimeForBooking()
): AvailableSlot | null {
  const validSlots = filterSlotsByMinimumAdvance(slots, now);
  if (validSlots.length === 0) {
    return null;
  }
  
  // Sort by start time and return the earliest
  return validSlots.sort((a, b) => a.start.getTime() - b.start.getTime())[0];
}

/**
 * Check if a time interval is in the past
 */
export function isIntervalInPast(interval: TimeInterval, now: Date = getCurrentTimeForBooking()): boolean {
  return interval.end.getTime() < now.getTime();
}

/**
 * Check if a time interval is currently active (now is within the interval)
 */
export function isIntervalCurrentlyActive(interval: TimeInterval, now: Date = getCurrentTimeForBooking()): boolean {
  return now.getTime() >= interval.start.getTime() && now.getTime() < interval.end.getTime();
}
