import { describe, it, expect, beforeEach } from 'vitest';
import { isSlotValidForBooking, findFirstValidSlot, filterValidBookingSlots } from './bookingValidation';
import { setCurrentTime, clearTimeOverride } from '../../shared/time/nowUtils';
import type { AvailableSlot } from '../availability/availability.types';

describe('bookingValidation', () => {
  beforeEach(() => {
    clearTimeOverride();
  });

  describe('isSlotValidForBooking', () => {
    it('should reject slots starting less than 1 hour from now', () => {
      const now = new Date('2024-01-15T10:00:00');
      setCurrentTime(now);

      const slot: AvailableSlot = {
        start: new Date('2024-01-15T10:30:00'),
        end: new Date('2024-01-15T11:00:00'),
        participants: ['user1'],
      };

      expect(isSlotValidForBooking(slot, now)).toBe(false);
    });

    it('should accept slots starting exactly 1 hour from now', () => {
      const now = new Date('2024-01-15T10:00:00');
      setCurrentTime(now);

      const slot: AvailableSlot = {
        start: new Date('2024-01-15T11:00:00'),
        end: new Date('2024-01-15T11:30:00'),
        participants: ['user1'],
      };

      expect(isSlotValidForBooking(slot, now)).toBe(true);
    });

    it('should accept slots starting more than 1 hour from now', () => {
      const now = new Date('2024-01-15T10:00:00');
      setCurrentTime(now);

      const slot: AvailableSlot = {
        start: new Date('2024-01-15T12:00:00'),
        end: new Date('2024-01-15T12:30:00'),
        participants: ['user1'],
      };

      expect(isSlotValidForBooking(slot, now)).toBe(true);
    });

    it('should reject slots in the past', () => {
      const now = new Date('2024-01-15T10:00:00');
      setCurrentTime(now);

      const slot: AvailableSlot = {
        start: new Date('2024-01-15T09:00:00'),
        end: new Date('2024-01-15T09:30:00'),
        participants: ['user1'],
      };

      expect(isSlotValidForBooking(slot, now)).toBe(false);
    });

    it('should use current time when no time is provided', () => {
      const now = new Date('2024-01-15T10:00:00');
      setCurrentTime(now);

      const slot: AvailableSlot = {
        start: new Date('2024-01-15T11:00:00'),
        end: new Date('2024-01-15T11:30:00'),
        participants: ['user1'],
      };

      expect(isSlotValidForBooking(slot)).toBe(true);
    });
  });

  describe('findFirstValidSlot', () => {
    it('should return the earliest valid slot', () => {
      const now = new Date('2024-01-15T10:00:00');
      setCurrentTime(now);

      const slots: AvailableSlot[] = [
        {
          start: new Date('2024-01-15T10:30:00'),
          end: new Date('2024-01-15T11:00:00'),
          participants: ['user1'],
        },
        {
          start: new Date('2024-01-15T11:00:00'),
          end: new Date('2024-01-15T11:30:00'),
          participants: ['user1'],
        },
        {
          start: new Date('2024-01-15T12:00:00'),
          end: new Date('2024-01-15T12:30:00'),
          participants: ['user1'],
        },
      ];

      const result = findFirstValidSlot(slots, now);
      expect(result?.start.getTime()).toBe(new Date('2024-01-15T11:00:00').getTime());
    });

    it('should return null when no valid slots exist', () => {
      const now = new Date('2024-01-15T10:00:00');
      setCurrentTime(now);

      const slots: AvailableSlot[] = [
        {
          start: new Date('2024-01-15T10:30:00'),
          end: new Date('2024-01-15T11:00:00'),
          participants: ['user1'],
        },
        {
          start: new Date('2024-01-15T10:45:00'),
          end: new Date('2024-01-15T11:15:00'),
          participants: ['user1'],
        },
      ];

      const result = findFirstValidSlot(slots, now);
      expect(result).toBeNull();
    });

    it('should return null when slots array is empty', () => {
      const now = new Date('2024-01-15T10:00:00');
      setCurrentTime(now);

      const result = findFirstValidSlot([], now);
      expect(result).toBeNull();
    });

    it('should handle unsorted slots correctly', () => {
      const now = new Date('2024-01-15T10:00:00');
      setCurrentTime(now);

      const slots: AvailableSlot[] = [
        {
          start: new Date('2024-01-15T14:00:00'),
          end: new Date('2024-01-15T14:30:00'),
          participants: ['user1'],
        },
        {
          start: new Date('2024-01-15T11:00:00'),
          end: new Date('2024-01-15T11:30:00'),
          participants: ['user1'],
        },
        {
          start: new Date('2024-01-15T12:00:00'),
          end: new Date('2024-01-15T12:30:00'),
          participants: ['user1'],
        },
      ];

      const result = findFirstValidSlot(slots, now);
      expect(result?.start.getTime()).toBe(new Date('2024-01-15T11:00:00').getTime());
    });
  });

  describe('filterValidBookingSlots', () => {
    it('should filter out invalid slots', () => {
      const now = new Date('2024-01-15T10:00:00');
      setCurrentTime(now);

      const slots: AvailableSlot[] = [
        {
          start: new Date('2024-01-15T10:30:00'),
          end: new Date('2024-01-15T11:00:00'),
          participants: ['user1'],
        },
        {
          start: new Date('2024-01-15T11:00:00'),
          end: new Date('2024-01-15T11:30:00'),
          participants: ['user1'],
        },
        {
          start: new Date('2024-01-15T12:00:00'),
          end: new Date('2024-01-15T12:30:00'),
          participants: ['user1'],
        },
      ];

      const result = filterValidBookingSlots(slots, now);
      expect(result.length).toBe(2);
      expect(result[0].start.getTime()).toBe(new Date('2024-01-15T11:00:00').getTime());
      expect(result[1].start.getTime()).toBe(new Date('2024-01-15T12:00:00').getTime());
    });

    it('should return empty array when no valid slots', () => {
      const now = new Date('2024-01-15T10:00:00');
      setCurrentTime(now);

      const slots: AvailableSlot[] = [
        {
          start: new Date('2024-01-15T10:30:00'),
          end: new Date('2024-01-15T11:00:00'),
          participants: ['user1'],
        },
      ];

      const result = filterValidBookingSlots(slots, now);
      expect(result.length).toBe(0);
    });
  });
});
