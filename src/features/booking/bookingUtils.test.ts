import { describe, it, expect } from 'vitest';
import {
  MINIMUM_ADVANCE_BOOKING_MINUTES,
  getCurrentTimeForBooking,
  getMinimumBookingTime,
  meetsMinimumAdvanceRequirement,
  filterSlotsByMinimumAdvance,
  findEarliestAvailableSlot,
  isIntervalInPast,
  isIntervalCurrentlyActive,
} from './bookingUtils';
import type { AvailableSlot } from '../availability/availability.types';

describe('bookingUtils', () => {
  describe('MINIMUM_ADVANCE_BOOKING_MINUTES', () => {
    it('should be 60 minutes (1 hour)', () => {
      expect(MINIMUM_ADVANCE_BOOKING_MINUTES).toBe(60);
    });
  });

  describe('getCurrentTimeForBooking', () => {
    it('should return a Date object', () => {
      const result = getCurrentTimeForBooking();
      expect(result).toBeInstanceOf(Date);
    });
  });

  describe('getMinimumBookingTime', () => {
    it('should return now + 60 minutes by default', () => {
      const now = new Date('2024-01-15T10:00:00.000Z');
      const result = getMinimumBookingTime(now);
      const expected = new Date('2024-01-15T11:00:00.000Z');
      expect(result.getTime()).toBe(expected.getTime());
    });

    it('should use custom now parameter', () => {
      const now = new Date('2024-01-15T14:30:00.000Z');
      const result = getMinimumBookingTime(now);
      const expected = new Date('2024-01-15T15:30:00.000Z');
      expect(result.getTime()).toBe(expected.getTime());
    });
  });

  describe('meetsMinimumAdvanceRequirement', () => {
    it('should return true for slot starting exactly at minimum time', () => {
      const now = new Date('2024-01-15T10:00:00.000Z');
      const slotStart = new Date('2024-01-15T11:00:00.000Z');
      expect(meetsMinimumAdvanceRequirement(slotStart, now)).toBe(true);
    });

    it('should return true for slot starting after minimum time', () => {
      const now = new Date('2024-01-15T10:00:00.000Z');
      const slotStart = new Date('2024-01-15T11:30:00.000Z');
      expect(meetsMinimumAdvanceRequirement(slotStart, now)).toBe(true);
    });

    it('should return false for slot starting before minimum time', () => {
      const now = new Date('2024-01-15T10:00:00.000Z');
      const slotStart = new Date('2024-01-15T10:30:00.000Z');
      expect(meetsMinimumAdvanceRequirement(slotStart, now)).toBe(false);
    });

    it('should return false for slot starting in the past', () => {
      const now = new Date('2024-01-15T10:00:00.000Z');
      const slotStart = new Date('2024-01-15T09:00:00.000Z');
      expect(meetsMinimumAdvanceRequirement(slotStart, now)).toBe(false);
    });
  });

  describe('filterSlotsByMinimumAdvance', () => {
    const slots: AvailableSlot[] = [
      { start: new Date('2024-01-15T09:00:00.000Z'), end: new Date('2024-01-15T09:30:00.000Z'), participants: ['user1'] },
      { start: new Date('2024-01-15T10:30:00.000Z'), end: new Date('2024-01-15T11:00:00.000Z'), participants: ['user1'] },
      { start: new Date('2024-01-15T11:00:00.000Z'), end: new Date('2024-01-15T11:30:00.000Z'), participants: ['user1'] },
      { start: new Date('2024-01-15T12:00:00.000Z'), end: new Date('2024-01-15T12:30:00.000Z'), participants: ['user1'] },
    ];

    it('should filter out slots that do not meet minimum advance requirement', () => {
      const now = new Date('2024-01-15T10:00:00.000Z');
      const result = filterSlotsByMinimumAdvance(slots, now);
      expect(result).toHaveLength(2);
      expect(result[0].start.getTime()).toBe(new Date('2024-01-15T11:00:00.000Z').getTime());
      expect(result[1].start.getTime()).toBe(new Date('2024-01-15T12:00:00.000Z').getTime());
    });

    it('should return empty array if no slots meet requirement', () => {
      const now = new Date('2024-01-15T13:00:00.000Z');
      const result = filterSlotsByMinimumAdvance(slots, now);
      expect(result).toHaveLength(0);
    });

    it('should return all slots if all meet requirement', () => {
      const now = new Date('2024-01-15T08:00:00.000Z');
      const result = filterSlotsByMinimumAdvance(slots, now);
      expect(result).toHaveLength(4);
    });
  });

  describe('findEarliestAvailableSlot', () => {
    const slots: AvailableSlot[] = [
      { start: new Date('2024-01-15T12:00:00.000Z'), end: new Date('2024-01-15T12:30:00.000Z'), participants: ['user1'] },
      { start: new Date('2024-01-15T11:00:00.000Z'), end: new Date('2024-01-15T11:30:00.000Z'), participants: ['user1'] },
      { start: new Date('2024-01-15T10:30:00.000Z'), end: new Date('2024-01-15T11:00:00.000Z'), participants: ['user1'] },
    ];

    it('should return the earliest valid slot', () => {
      const now = new Date('2024-01-15T10:00:00.000Z');
      const result = findEarliestAvailableSlot(slots, now);
      expect(result).not.toBeNull();
      expect(result?.start.getTime()).toBe(new Date('2024-01-15T11:00:00.000Z').getTime());
    });

    it('should return null if no valid slots exist', () => {
      const now = new Date('2024-01-15T13:00:00.000Z');
      const result = findEarliestAvailableSlot(slots, now);
      expect(result).toBeNull();
    });

    it('should return null if slots array is empty', () => {
      const now = new Date('2024-01-15T10:00:00.000Z');
      const result = findEarliestAvailableSlot([], now);
      expect(result).toBeNull();
    });
  });

  describe('isIntervalInPast', () => {
    it('should return true for interval that ended in the past', () => {
      const now = new Date('2024-01-15T10:00:00.000Z');
      const interval = { start: new Date('2024-01-15T09:00:00.000Z'), end: new Date('2024-01-15T09:30:00.000Z') };
      expect(isIntervalInPast(interval, now)).toBe(true);
    });

    it('should return false for interval that ended in the future', () => {
      const now = new Date('2024-01-15T10:00:00.000Z');
      const interval = { start: new Date('2024-01-15T10:30:00.000Z'), end: new Date('2024-01-15T11:00:00.000Z') };
      expect(isIntervalInPast(interval, now)).toBe(false);
    });

    it('should return false for interval currently active', () => {
      const now = new Date('2024-01-15T10:15:00.000Z');
      const interval = { start: new Date('2024-01-15T10:00:00.000Z'), end: new Date('2024-01-15T11:00:00.000Z') };
      expect(isIntervalInPast(interval, now)).toBe(false);
    });
  });

  describe('isIntervalCurrentlyActive', () => {
    it('should return true when now is within the interval', () => {
      const now = new Date('2024-01-15T10:15:00.000Z');
      const interval = { start: new Date('2024-01-15T10:00:00.000Z'), end: new Date('2024-01-15T11:00:00.000Z') };
      expect(isIntervalCurrentlyActive(interval, now)).toBe(true);
    });

    it('should return false when now is before the interval', () => {
      const now = new Date('2024-01-15T09:30:00.000Z');
      const interval = { start: new Date('2024-01-15T10:00:00.000Z'), end: new Date('2024-01-15T11:00:00.000Z') };
      expect(isIntervalCurrentlyActive(interval, now)).toBe(false);
    });

    it('should return false when now is after the interval', () => {
      const now = new Date('2024-01-15T11:30:00.000Z');
      const interval = { start: new Date('2024-01-15T10:00:00.000Z'), end: new Date('2024-01-15T11:00:00.000Z') };
      expect(isIntervalCurrentlyActive(interval, now)).toBe(false);
    });

    it('should return false when now is exactly at the end time', () => {
      const now = new Date('2024-01-15T11:00:00.000Z');
      const interval = { start: new Date('2024-01-15T10:00:00.000Z'), end: new Date('2024-01-15T11:00:00.000Z') };
      expect(isIntervalCurrentlyActive(interval, now)).toBe(false);
    });
  });
});
