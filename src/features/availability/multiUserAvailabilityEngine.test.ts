import { describe, it, expect } from 'vitest';
import { findMultiUserAvailableSlots, getSlotDetailsForUsers } from './multiUserAvailabilityEngine';
import { getDemoProfiles } from '../users/demoProfiles';
import type { Booking } from '../bookings/booking.types';
import type { DemoProfile } from '../users/user.types';

describe('multiUserAvailabilityEngine', () => {
  const profiles = getDemoProfiles();
  const alice = profiles[0]; // demo-alice
  const bob = profiles[1];   // demo-bob
  const carol = profiles[2]; // demo-carol

  const getMonday = () => {
    const d = new Date();
    const day = d.getDay();
    const diff = day === 0 ? -6 : 1 - day;
    d.setDate(d.getDate() + diff);
    d.setHours(0, 0, 0, 0);
    return d;
  };

  const monday = getMonday();
  const friday = new Date(monday);
  friday.setDate(friday.getDate() + 4);
  friday.setHours(23, 59, 59, 999);

  describe('findMultiUserAvailableSlots', () => {
    it('should return empty array for empty users array', () => {
      const slots = findMultiUserAvailableSlots([], [], 30, { start: monday, end: friday });
      expect(slots).toEqual([]);
    });

    it('should work with single user (same as findAvailableSlots)', () => {
      const slots = findMultiUserAvailableSlots([alice], [], 30, { start: monday, end: friday });
      
      expect(slots.length).toBeGreaterThan(0);
      expect(slots.every(s => s.participants.includes('demo-alice'))).toBe(true);
    });

    it('should find common slots for 2 users', () => {
      const slots = findMultiUserAvailableSlots([alice, bob], [], 30, { start: monday, end: friday });
      
      // Should have some common slots
      expect(slots.length).toBeGreaterThan(0);
      
      // All slots should include both participants
      expect(slots.every(s => s.participants.includes('demo-alice'))).toBe(true);
      expect(slots.every(s => s.participants.includes('demo-bob'))).toBe(true);
      expect(slots.every(s => s.participants.length === 2)).toBe(true);
    });

    it('should find common slots for 3 users', () => {
      const slots = findMultiUserAvailableSlots(
        [alice, bob, carol],
        [],
        30,
        { start: monday, end: friday }
      );
      
      // Should have some common slots (though fewer than with 2 users)
      expect(slots.length).toBeGreaterThan(0);
      
      // All slots should include all three participants
      expect(slots.every(s => s.participants.includes('demo-alice'))).toBe(true);
      expect(slots.every(s => s.participants.includes('demo-bob'))).toBe(true);
      expect(slots.every(s => s.participants.includes('demo-carol'))).toBe(true);
      expect(slots.every(s => s.participants.length === 3)).toBe(true);
    });

    it('should return fewer slots for more users', () => {
      const slots2Users = findMultiUserAvailableSlots([alice, bob], [], 30, { start: monday, end: friday });
      const slots3Users = findMultiUserAvailableSlots([alice, bob, carol], [], 30, { start: monday, end: friday });
      
      // More users = fewer common slots
      expect(slots3Users.length).toBeLessThanOrEqual(slots2Users.length);
    });

    it('should exclude slots where any participant has a booking', () => {
      // Create a booking for Alice on Monday at 11:00
      const mondayEleven = new Date(monday);
      mondayEleven.setHours(11, 0, 0, 0);
      const mondayElevenThirty = new Date(monday);
      mondayElevenThirty.setHours(11, 30, 0, 0);

      const booking: Booking = {
        id: 'test-booking',
        participantIds: ['demo-alice'],
        start: mondayEleven,
        end: mondayElevenThirty,
        status: 'confirmed',
        source: 'local-demo',
      };

      const slotsWithoutBooking = findMultiUserAvailableSlots(
        [alice, bob],
        [],
        30,
        { start: monday, end: friday }
      );

      const slotsWithBooking = findMultiUserAvailableSlots(
        [alice, bob],
        [booking],
        30,
        { start: monday, end: friday }
      );

      // Should have fewer slots when booking exists (or equal if the slot wasn't common)
      expect(slotsWithBooking.length).toBeLessThanOrEqual(slotsWithoutBooking.length);

      // Should not have the 11:00 slot on Monday if it was available before
      const had11amSlot = slotsWithoutBooking.some(
        s => s.start.getTime() === mondayEleven.getTime()
      );
      const has11amSlot = slotsWithBooking.some(
        s => s.start.getTime() === mondayEleven.getTime()
      );
      
      // If the slot was available before, it should not be available now
      if (had11amSlot) {
        expect(has11amSlot).toBe(false);
      }
    });

    it('should ignore cancelled bookings', () => {
      const mondayEleven = new Date(monday);
      mondayEleven.setHours(11, 0, 0, 0);
      const mondayElevenThirty = new Date(monday);
      mondayElevenThirty.setHours(11, 30, 0, 0);

      const cancelledBooking: Booking = {
        id: 'test-booking',
        participantIds: ['demo-alice'],
        start: mondayEleven,
        end: mondayElevenThirty,
        status: 'cancelled',
        source: 'local-demo',
      };

      const slotsWithoutBooking = findMultiUserAvailableSlots(
        [alice, bob],
        [],
        30,
        { start: monday, end: friday }
      );

      const slotsWithCancelledBooking = findMultiUserAvailableSlots(
        [alice, bob],
        [cancelledBooking],
        30,
        { start: monday, end: friday }
      );

      // Cancelled bookings should not affect availability
      expect(slotsWithCancelledBooking.length).toBe(slotsWithoutBooking.length);
    });

    it('should handle users with no overlapping working hours', () => {
      // Create users with completely different working hours
      const morningUser: DemoProfile = {
        ...alice,
        id: 'morning-user',
        workingHours: { start: '06:00', end: '12:00', days: [1, 2, 3, 4, 5] },
        busyIntervals: [],
      };

      const afternoonUser: DemoProfile = {
        ...bob,
        id: 'afternoon-user',
        workingHours: { start: '13:00', end: '19:00', days: [1, 2, 3, 4, 5] },
        busyIntervals: [],
      };

      const slots = findMultiUserAvailableSlots(
        [morningUser, afternoonUser],
        [],
        30,
        { start: monday, end: friday }
      );

      // Should have no common slots
      expect(slots.length).toBe(0);
    });

    it('should respect meeting duration', () => {
      const slots30min = findMultiUserAvailableSlots([alice, bob], [], 30, { start: monday, end: friday });
      const slots60min = findMultiUserAvailableSlots([alice, bob], [], 60, { start: monday, end: friday });

      // Longer meetings should have fewer available slots
      expect(slots60min.length).toBeLessThan(slots30min.length);

      // All slots should have correct duration
      slots30min.forEach(slot => {
        const duration = (slot.end.getTime() - slot.start.getTime()) / (1000 * 60);
        expect(duration).toBe(30);
      });

      slots60min.forEach(slot => {
        const duration = (slot.end.getTime() - slot.start.getTime()) / (1000 * 60);
        expect(duration).toBe(60);
      });
    });

    it('should handle bookings that affect multiple participants', () => {
      const mondayEleven = new Date(monday);
      mondayEleven.setHours(11, 0, 0, 0);
      const mondayElevenThirty = new Date(monday);
      mondayElevenThirty.setHours(11, 30, 0, 0);

      // Booking that includes both Alice and Bob
      const multiParticipantBooking: Booking = {
        id: 'multi-booking',
        participantIds: ['demo-alice', 'demo-bob'],
        start: mondayEleven,
        end: mondayElevenThirty,
        status: 'confirmed',
        source: 'local-demo',
      };

      const slots = findMultiUserAvailableSlots(
        [alice, bob],
        [multiParticipantBooking],
        30,
        { start: monday, end: friday }
      );

      // Should not have the 11:00 slot
      const has11amSlot = slots.some(
        s => s.start.getTime() === mondayEleven.getTime()
      );
      expect(has11amSlot).toBe(false);
    });
  });

  describe('getSlotDetailsForUsers', () => {
    it('should return details for all users', () => {
      const slot = {
        start: new Date('2024-01-15T14:00:00'),
        end: new Date('2024-01-15T14:30:00'),
        participants: ['demo-alice', 'demo-bob'],
      };

      const details = getSlotDetailsForUsers(slot, [alice, bob]);

      expect(details.length).toBe(2);
      expect(details[0].userId).toBe('demo-alice');
      expect(details[0].userName).toBe('Alice Chen');
      expect(details[0].timezone).toBe('America/New_York');
      expect(details[1].userId).toBe('demo-bob');
      expect(details[1].userName).toBe('Bob Martinez');
      expect(details[1].timezone).toBe('America/Chicago');
    });

    it('should include start and end times', () => {
      const start = new Date('2024-01-15T14:00:00');
      const end = new Date('2024-01-15T14:30:00');
      const slot = {
        start,
        end,
        participants: ['demo-alice'],
      };

      const details = getSlotDetailsForUsers(slot, [alice]);

      expect(details[0].localStart).toEqual(start);
      expect(details[0].localEnd).toEqual(end);
    });
  });
});
