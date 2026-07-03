import { describe, it, expect } from 'vitest';
import {
  getCurrentTime,
  meetsMinimumLeadTime,
  filterSlotsByLeadTime,
  findEarliestValidSlot,
  MINIMUM_LEAD_TIME_MINUTES,
} from './bookingTimeUtils';

describe('bookingTimeUtils', () => {
  describe('getCurrentTime', () => {
    it('should return current time', () => {
      const before = new Date();
      const result = getCurrentTime();
      const after = new Date();

      expect(result.getTime()).toBeGreaterThanOrEqual(before.getTime());
      expect(result.getTime()).toBeLessThanOrEqual(after.getTime());
    });
  });

  describe('MINIMUM_LEAD_TIME_MINUTES', () => {
    it('should be defined as 60 minutes', () => {
      expect(MINIMUM_LEAD_TIME_MINUTES).toBe(60);
    });
  });

  describe('meetsMinimumLeadTime', () => {
    it('should return true for slot starting more than minimum lead time in the future', () => {
      const now = new Date('2024-01-01T10:00:00');
      const slotStart = new Date('2024-01-01T11:30:00'); // 1.5 hours later

      expect(meetsMinimumLeadTime(slotStart, now)).toBe(true);
    });

    it('should return true for slot starting exactly minimum lead time in the future', () => {
      const now = new Date('2024-01-01T10:00:00');
      const slotStart = new Date('2024-01-01T11:00:00'); // Exactly 1 hour later

      expect(meetsMinimumLeadTime(slotStart, now)).toBe(true);
    });

    it('should return false for slot starting less than minimum lead time in the future', () => {
      const now = new Date('2024-01-01T10:00:00');
      const slotStart = new Date('2024-01-01T10:30:00'); // 30 minutes later

      expect(meetsMinimumLeadTime(slotStart, now)).toBe(false);
    });

    it('should return false for slot in the past', () => {
      const now = new Date('2024-01-01T10:00:00');
      const slotStart = new Date('2024-01-01T09:00:00'); // 1 hour earlier

      expect(meetsMinimumLeadTime(slotStart, now)).toBe(false);
    });

    it('should use current time when reference time not provided', () => {
      const slotStart = new Date();
      slotStart.setHours(slotStart.getHours() + 2);

      expect(meetsMinimumLeadTime(slotStart)).toBe(true);
    });
  });

  describe('filterSlotsByLeadTime', () => {
    it('should filter out slots that do not meet lead time requirement', () => {
      const now = new Date('2024-01-01T10:00:00');
      const slots = [
        { start: new Date('2024-01-01T09:00:00') }, // Past
        { start: new Date('2024-01-01T10:30:00') }, // 30 min - invalid
        { start: new Date('2024-01-01T11:00:00') }, // 1 hour - valid
        { start: new Date('2024-01-01T12:00:00') }, // 2 hours - valid
      ];

      const result = filterSlotsByLeadTime(slots, now);

      expect(result).toHaveLength(2);
      expect(result[0].start.getTime()).toBe(new Date('2024-01-01T11:00:00').getTime());
      expect(result[1].start.getTime()).toBe(new Date('2024-01-01T12:00:00').getTime());
    });

    it('should return empty array when no slots meet lead time', () => {
      const now = new Date('2024-01-01T10:00:00');
      const slots = [
        { start: new Date('2024-01-01T09:00:00') },
        { start: new Date('2024-01-01T10:30:00') },
      ];

      const result = filterSlotsByLeadTime(slots, now);

      expect(result).toHaveLength(0);
    });

    it('should return all slots when all meet lead time', () => {
      const now = new Date('2024-01-01T10:00:00');
      const slots = [
        { start: new Date('2024-01-01T11:00:00') },
        { start: new Date('2024-01-01T12:00:00') },
      ];

      const result = filterSlotsByLeadTime(slots, now);

      expect(result).toHaveLength(2);
    });
  });

  describe('findEarliestValidSlot', () => {
    it('should return the earliest slot that meets lead time', () => {
      const now = new Date('2024-01-01T10:00:00');
      const slots = [
        { start: new Date('2024-01-01T09:00:00') }, // Past
        { start: new Date('2024-01-01T10:30:00') }, // Invalid
        { start: new Date('2024-01-01T12:00:00') }, // Valid but not earliest
        { start: new Date('2024-01-01T11:00:00') }, // Earliest valid
      ];

      const result = findEarliestValidSlot(slots, now);

      expect(result).toBeDefined();
      expect(result?.start.getTime()).toBe(new Date('2024-01-01T11:00:00').getTime());
    });

    it('should return undefined when no slots meet lead time', () => {
      const now = new Date('2024-01-01T10:00:00');
      const slots = [
        { start: new Date('2024-01-01T09:00:00') },
        { start: new Date('2024-01-01T10:30:00') },
      ];

      const result = findEarliestValidSlot(slots, now);

      expect(result).toBeUndefined();
    });

    it('should return undefined when slots array is empty', () => {
      const now = new Date('2024-01-01T10:00:00');
      const slots: { start: Date }[] = [];

      const result = findEarliestValidSlot(slots, now);

      expect(result).toBeUndefined();
    });

    it('should use current time when reference time not provided', () => {
      const futureSlot = new Date();
      futureSlot.setHours(futureSlot.getHours() + 2);

      const slots = [{ start: futureSlot }];

      const result = findEarliestValidSlot(slots);

      expect(result).toBeDefined();
      expect(result?.start.getTime()).toBe(futureSlot.getTime());
    });
  });
});
