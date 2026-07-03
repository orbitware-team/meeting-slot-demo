/**
 * Minimum lead time requirement in minutes.
 * A slot must start at least this many minutes after the reference time to be bookable.
 */
export const MINIMUM_LEAD_TIME_MINUTES = 60;

/**
 * Get the current time.
 * This function is centralized to allow mocking in tests for deterministic behavior.
 */
export function getCurrentTime(): Date {
  return new Date();
}

/**
 * Check if a slot meets the minimum lead time requirement.
 * A slot is valid if it starts at least MINIMUM_LEAD_TIME_MINUTES after the reference time.
 * 
 * @param slotStart - The start time of the slot
 * @param referenceTime - The reference time (defaults to current time)
 * @returns true if the slot meets the minimum lead time requirement
 */
export function meetsMinimumLeadTime(
  slotStart: Date,
  referenceTime: Date = getCurrentTime()
): boolean {
  const minimumStartTime = new Date(
    referenceTime.getTime() + MINIMUM_LEAD_TIME_MINUTES * 60 * 1000
  );
  return slotStart.getTime() >= minimumStartTime.getTime();
}

/**
 * Filter slots to only those that meet the minimum lead time requirement.
 * 
 * @param slots - Array of slots with start times
 * @param referenceTime - The reference time (defaults to current time)
 * @returns Filtered array of valid slots
 */
export function filterSlotsByLeadTime<T extends { start: Date }>(
  slots: T[],
  referenceTime: Date = getCurrentTime()
): T[] {
  return slots.filter((slot) => meetsMinimumLeadTime(slot.start, referenceTime));
}

/**
 * Find the earliest slot that meets the minimum lead time requirement.
 * 
 * @param slots - Array of slots with start times
 * @param referenceTime - The reference time (defaults to current time)
 * @returns The earliest valid slot, or undefined if none exist
 */
export function findEarliestValidSlot<T extends { start: Date }>(
  slots: T[],
  referenceTime: Date = getCurrentTime()
): T | undefined {
  const validSlots = filterSlotsByLeadTime(slots, referenceTime);
  if (validSlots.length === 0) return undefined;
  
  return validSlots.reduce((earliest, current) => 
    current.start.getTime() < earliest.start.getTime() ? current : earliest
  );
}
