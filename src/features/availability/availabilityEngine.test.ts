import { describe, it, expect } from 'vitest';
import { findAvailableSlots, findAvailableSlotsForDate } from './availabilityEngine';
import type { Participant } from '../participants/participants.types';

describe('availabilityEngine', () => {
  const mockParticipants: Participant[] = [
    { id: '1', name: 'Alice' },
    { id: '2', name: 'Bob' },
  ];

  const baseRequest = {
    participants: mockParticipants,
    workingHours: {
      start: '09:00',
      end: '17:00',
      days: [1, 2, 3, 4, 5], // Monday-Friday
    },
    busyIntervals: [],
    meetingDuration: 60,
    bufferRules: {
      beforeMinutes: 0,
      afterMinutes: 0,
    },
    dateRange: {
      start: new Date(2024, 0, 1), // Monday (Jan 1, 2024)
      end: new Date(2024, 0, 5), // Friday (Jan 5, 2024)
    },
  };

  it('should find available slots when no busy intervals', () => {
    const slots = findAvailableSlots(baseRequest);

    expect(slots.length).toBeGreaterThan(0);
    expect(slots[0].participants).toEqual(['1', '2']);
  });

  it('should respect working hours', () => {
    const slots = findAvailableSlots(baseRequest);

    slots.forEach((slot) => {
      const hour = slot.start.getHours();
      expect(hour).toBeGreaterThanOrEqual(9);
      expect(hour).toBeLessThan(17);
    });
  });

  it('should skip weekends', () => {
    const request = {
      ...baseRequest,
      dateRange: {
        start: new Date(2024, 0, 6), // Saturday (Jan 6, 2024)
        end: new Date(2024, 0, 7), // Sunday (Jan 7, 2024)
      },
    };

    const slots = findAvailableSlots(request);
    expect(slots.length).toBe(0);
  });

  it('should exclude busy intervals', () => {
    const busyDate = new Date(2024, 0, 1); // Monday (Jan 1, 2024)
    busyDate.setHours(10, 0, 0, 0);

    const request = {
      ...baseRequest,
      busyIntervals: [
        {
          start: busyDate,
          end: new Date(busyDate.getTime() + 60 * 60 * 1000), // 1 hour
        },
      ],
    };

    const slots = findAvailableSlots(request);

    // Should not have a slot at 10:00 on Jan 1
    const has10amSlot = slots.some(
      (slot) =>
        slot.start.getHours() === 10 &&
        slot.start.getMinutes() === 0 &&
        slot.start.getDate() === 1
    );
    expect(has10amSlot).toBe(false);
  });

  it('should respect buffer rules', () => {
    const busyDate = new Date(2024, 0, 1); // Monday (Jan 1, 2024)
    busyDate.setHours(10, 0, 0, 0);

    const request = {
      ...baseRequest,
      busyIntervals: [
        {
          start: busyDate,
          end: new Date(busyDate.getTime() + 60 * 60 * 1000),
        },
      ],
      bufferRules: {
        beforeMinutes: 15,
        afterMinutes: 15,
      },
    };

    const slots = findAvailableSlots(request);

    // Should not have slots at 9:45 or 11:00 on Jan 1 (15 min buffer each side of busy interval)
    const has945Slot = slots.some(
      (slot) =>
        slot.start.getHours() === 9 &&
        slot.start.getMinutes() === 45 &&
        slot.start.getDate() === 1
    );
    const has11amSlot = slots.some(
      (slot) =>
        slot.start.getHours() === 11 &&
        slot.start.getMinutes() === 0 &&
        slot.start.getDate() === 1
    );

    expect(has945Slot).toBe(false);
    expect(has11amSlot).toBe(false);
  });

  it('should find slots for a specific date', () => {
    const date = new Date(2024, 0, 1); // Monday (Jan 1, 2024)
    const slots = findAvailableSlotsForDate(baseRequest, date);

    expect(slots.length).toBeGreaterThan(0);
    slots.forEach((slot) => {
      expect(slot.start.toDateString()).toBe(date.toDateString());
    });
  });

  it('should validate meeting duration is positive', () => {
    const request = {
      ...baseRequest,
      meetingDuration: -60,
    };

    expect(() => findAvailableSlots(request)).toThrow();
  });

  it('should validate working hours format', () => {
    const request = {
      ...baseRequest,
      workingHours: {
        ...baseRequest.workingHours,
        start: 'invalid',
      },
    };

    expect(() => findAvailableSlots(request)).toThrow();
  });
});
