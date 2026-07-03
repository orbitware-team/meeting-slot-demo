import type { AvailableSlot } from '../availability/availability.types';
import { getCurrentTime } from '../../shared/time/nowUtils';
import { addHours } from '../../shared/time/timeUtils';

const MINIMUM_ADVANCE_HOURS = 1;

/**
 * Check if a slot is valid for booking based on minimum advance time rule
 * A slot must start at least 1 hour from now to be bookable
 */
export function isSlotValidForBooking(slot: AvailableSlot, currentTime: Date = getCurrentTime()): boolean {
  const minimumStartTime = addHours(currentTime, MINIMUM_ADVANCE_HOURS);
  return slot.start >= minimumStartTime;
}

/**
 * Find the first valid slot from a list of available slots
 * Returns the earliest slot that meets the minimum advance time requirement
 * Returns null if no valid slots exist
 */
export function findFirstValidSlot(slots: AvailableSlot[], currentTime: Date = getCurrentTime()): AvailableSlot | null {
  const validSlots = slots.filter(slot => isSlotValidForBooking(slot, currentTime));
  
  if (validSlots.length === 0) {
    return null;
  }
  
  // Sort by start time and return the earliest
  validSlots.sort((a, b) => a.start.getTime() - b.start.getTime());
  return validSlots[0];
}

/**
 * Filter slots to only include those valid for booking
 */
export function filterValidBookingSlots(slots: AvailableSlot[], currentTime: Date = getCurrentTime()): AvailableSlot[] {
  return slots.filter(slot => isSlotValidForBooking(slot, currentTime));
}
