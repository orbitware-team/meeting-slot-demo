import { findAvailableSlots } from './availabilityEngine';
import type { AvailableSlot } from './availability.types';
import type { DemoProfile } from '../users/user.types';
import type { Booking } from '../bookings/booking.types';

/**
 * Find available slots where ALL users are available simultaneously
 * This function handles multiple users with different timezones and working hours
 */
export function findMultiUserAvailableSlots(
  users: DemoProfile[],
  bookings: Booking[],
  meetingDuration: number,
  dateRange: { start: Date; end: Date }
): AvailableSlot[] {
  if (users.length === 0) {
    return [];
  }

  // Single user case - use existing logic
  if (users.length === 1) {
    const user = users[0];
    const userBookings = bookings
      .filter(b => b.participantIds.includes(user.id) && b.status === 'confirmed')
      .map(b => ({ start: b.start, end: b.end }));
    
    const busyIntervals = [...user.busyIntervals, ...userBookings];
    
    return findAvailableSlots({
      participants: [{ id: user.id, name: user.name }],
      workingHours: user.workingHours,
      busyIntervals,
      meetingDuration,
      dateRange,
    });
  }

  // Multi-user case - find intersection
  const userSlots: Map<string, AvailableSlot[]> = new Map();
  
  // Calculate individual availability for each user
  for (const user of users) {
    const userBookings = bookings
      .filter(b => b.participantIds.includes(user.id) && b.status === 'confirmed')
      .map(b => ({ start: b.start, end: b.end }));
    
    const busyIntervals = [...user.busyIntervals, ...userBookings];
    
    const slots = findAvailableSlots({
      participants: [{ id: user.id, name: user.name }],
      workingHours: user.workingHours,
      busyIntervals,
      meetingDuration,
      dateRange,
    });
    
    userSlots.set(user.id, slots);
  }
  
  // Find intersection of all user slots
  const allUserSlots = Array.from(userSlots.values());
  
  if (allUserSlots.length === 0) {
    return [];
  }
  
  // Start with the first user's slots
  let commonSlots = allUserSlots[0];
  
  // Intersect with each subsequent user's slots
  for (let i = 1; i < allUserSlots.length; i++) {
    commonSlots = intersectSlots(commonSlots, allUserSlots[i]);
    
    // Early exit if no common slots remain
    if (commonSlots.length === 0) {
      return [];
    }
  }
  
  // Add all participant IDs to the common slots
  const participantIds = users.map(u => u.id);
  return commonSlots.map(slot => ({
    ...slot,
    participants: participantIds,
  }));
}

/**
 * Find the intersection of two slot arrays
 * Only returns slots that have exact time overlap (same start and end)
 */
function intersectSlots(
  slotsA: AvailableSlot[],
  slotsB: AvailableSlot[]
): AvailableSlot[] {
  const result: AvailableSlot[] = [];
  
  // Create a map for faster lookup
  const slotBMap = new Map<string, AvailableSlot>();
  for (const slotB of slotsB) {
    const key = `${slotB.start.getTime()}-${slotB.end.getTime()}`;
    slotBMap.set(key, slotB);
  }
  
  // Find matching slots
  for (const slotA of slotsA) {
    const key = `${slotA.start.getTime()}-${slotA.end.getTime()}`;
    const matchingSlot = slotBMap.get(key);
    
    if (matchingSlot) {
      result.push({
        start: slotA.start,
        end: slotA.end,
        participants: [...new Set([...slotA.participants, ...matchingSlot.participants])],
      });
    }
  }
  
  return result;
}

/**
 * Get user-specific details for a slot (for displaying timezone info)
 */
export function getSlotDetailsForUsers(
  slot: AvailableSlot,
  users: DemoProfile[]
): Array<{ userId: string; userName: string; timezone: string; localStart: Date; localEnd: Date }> {
  return users.map(user => ({
    userId: user.id,
    userName: user.name,
    timezone: user.timezone,
    localStart: slot.start, // Already in the correct timezone context
    localEnd: slot.end,
  }));
}
