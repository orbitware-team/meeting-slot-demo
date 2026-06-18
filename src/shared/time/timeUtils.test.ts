import { describe, it, expect } from 'vitest';
import {
  addMinutes,
  addHours,
  addDays,
  isWithinWorkingHours,
  isOverlapping,
  getDurationInMinutes,
  isWeekday,
  isWeekend,
  formatTime,
  parseTime,
  getStartOfDay,
  getEndOfDay,
  isSameDay,
  mergeOverlappingIntervals,
} from './timeUtils';
import type { TimeInterval } from './time.types';

describe('timeUtils', () => {
  describe('addMinutes', () => {
    it('should add minutes to a date', () => {
      const date = new Date('2024-01-01T10:00:00');
      const result = addMinutes(date, 30);
      expect(result.getHours()).toBe(10);
      expect(result.getMinutes()).toBe(30);
    });

    it('should handle negative minutes', () => {
      const date = new Date('2024-01-01T10:30:00');
      const result = addMinutes(date, -30);
      expect(result.getHours()).toBe(10);
      expect(result.getMinutes()).toBe(0);
    });
  });

  describe('addHours', () => {
    it('should add hours to a date', () => {
      const date = new Date('2024-01-01T10:00:00');
      const result = addHours(date, 2);
      expect(result.getHours()).toBe(12);
    });
  });

  describe('addDays', () => {
    it('should add days to a date', () => {
      const date = new Date('2024-01-01T10:00:00');
      const result = addDays(date, 1);
      expect(result.getDate()).toBe(2);
    });
  });

  describe('isWithinWorkingHours', () => {
    it('should return true for time within working hours', () => {
      const date = new Date('2024-01-01T10:30:00');
      expect(isWithinWorkingHours(date, 9, 0, 17, 0)).toBe(true);
    });

    it('should return false for time before working hours', () => {
      const date = new Date('2024-01-01T08:30:00');
      expect(isWithinWorkingHours(date, 9, 0, 17, 0)).toBe(false);
    });

    it('should return false for time after working hours', () => {
      const date = new Date('2024-01-01T18:00:00');
      expect(isWithinWorkingHours(date, 9, 0, 17, 0)).toBe(false);
    });

    it('should handle edge case at start time', () => {
      const date = new Date('2024-01-01T09:00:00');
      expect(isWithinWorkingHours(date, 9, 0, 17, 0)).toBe(true);
    });

    it('should handle edge case at end time', () => {
      const date = new Date('2024-01-01T17:00:00');
      expect(isWithinWorkingHours(date, 9, 0, 17, 0)).toBe(false);
    });
  });

  describe('isOverlapping', () => {
    it('should detect overlapping intervals', () => {
      const interval1: TimeInterval = {
        start: new Date('2024-01-01T10:00:00'),
        end: new Date('2024-01-01T11:00:00'),
      };
      const interval2: TimeInterval = {
        start: new Date('2024-01-01T10:30:00'),
        end: new Date('2024-01-01T11:30:00'),
      };
      expect(isOverlapping(interval1, interval2)).toBe(true);
    });

    it('should return false for non-overlapping intervals', () => {
      const interval1: TimeInterval = {
        start: new Date('2024-01-01T10:00:00'),
        end: new Date('2024-01-01T11:00:00'),
      };
      const interval2: TimeInterval = {
        start: new Date('2024-01-01T12:00:00'),
        end: new Date('2024-01-01T13:00:00'),
      };
      expect(isOverlapping(interval1, interval2)).toBe(false);
    });

    it('should handle edge case where intervals touch', () => {
      const interval1: TimeInterval = {
        start: new Date('2024-01-01T10:00:00'),
        end: new Date('2024-01-01T11:00:00'),
      };
      const interval2: TimeInterval = {
        start: new Date('2024-01-01T11:00:00'),
        end: new Date('2024-01-01T12:00:00'),
      };
      expect(isOverlapping(interval1, interval2)).toBe(false);
    });
  });

  describe('getDurationInMinutes', () => {
    it('should calculate duration in minutes', () => {
      const interval: TimeInterval = {
        start: new Date('2024-01-01T10:00:00'),
        end: new Date('2024-01-01T11:30:00'),
      };
      expect(getDurationInMinutes(interval)).toBe(90);
    });
  });

  describe('isWeekday', () => {
    it('should return true for Monday', () => {
      const date = new Date(2024, 0, 1); // Monday (Jan 1, 2024)
      expect(isWeekday(date)).toBe(true);
    });

    it('should return true for Friday', () => {
      const date = new Date(2024, 0, 5); // Friday (Jan 5, 2024)
      expect(isWeekday(date)).toBe(true);
    });

    it('should return false for Saturday', () => {
      const date = new Date(2024, 0, 6); // Saturday (Jan 6, 2024)
      expect(isWeekday(date)).toBe(false);
    });

    it('should return false for Sunday', () => {
      const date = new Date(2024, 0, 7); // Sunday (Jan 7, 2024)
      expect(isWeekday(date)).toBe(false);
    });
  });

  describe('isWeekend', () => {
    it('should return true for Saturday', () => {
      const date = new Date(2024, 0, 6); // Saturday (Jan 6, 2024)
      expect(isWeekend(date)).toBe(true);
    });

    it('should return true for Sunday', () => {
      const date = new Date(2024, 0, 7); // Sunday (Jan 7, 2024)
      expect(isWeekend(date)).toBe(true);
    });

    it('should return false for Monday', () => {
      const date = new Date(2024, 0, 1); // Monday (Jan 1, 2024)
      expect(isWeekend(date)).toBe(false);
    });
  });

  describe('formatTime', () => {
    it('should format time correctly', () => {
      const date = new Date('2024-01-01T09:05:00');
      expect(formatTime(date)).toBe('09:05');
    });

    it('should handle single digit hours', () => {
      const date = new Date('2024-01-01T09:00:00');
      expect(formatTime(date)).toBe('09:00');
    });
  });

  describe('parseTime', () => {
    it('should parse time string', () => {
      const result = parseTime('09:30');
      expect(result.hours).toBe(9);
      expect(result.minutes).toBe(30);
    });
  });

  describe('getStartOfDay', () => {
    it('should return start of day', () => {
      const date = new Date('2024-01-01T15:30:00');
      const result = getStartOfDay(date);
      expect(result.getHours()).toBe(0);
      expect(result.getMinutes()).toBe(0);
      expect(result.getSeconds()).toBe(0);
    });
  });

  describe('getEndOfDay', () => {
    it('should return end of day', () => {
      const date = new Date('2024-01-01T15:30:00');
      const result = getEndOfDay(date);
      expect(result.getHours()).toBe(23);
      expect(result.getMinutes()).toBe(59);
      expect(result.getSeconds()).toBe(59);
    });
  });

  describe('isSameDay', () => {
    it('should return true for same day', () => {
      const date1 = new Date('2024-01-01T10:00:00');
      const date2 = new Date('2024-01-01T15:00:00');
      expect(isSameDay(date1, date2)).toBe(true);
    });

    it('should return false for different days', () => {
      const date1 = new Date('2024-01-01T10:00:00');
      const date2 = new Date('2024-01-02T10:00:00');
      expect(isSameDay(date1, date2)).toBe(false);
    });
  });

  describe('mergeOverlappingIntervals', () => {
    it('should merge overlapping intervals', () => {
      const intervals: TimeInterval[] = [
        { start: new Date('2024-01-01T10:00:00'), end: new Date('2024-01-01T11:00:00') },
        { start: new Date('2024-01-01T10:30:00'), end: new Date('2024-01-01T12:00:00') },
      ];
      const result = mergeOverlappingIntervals(intervals);
      expect(result.length).toBe(1);
      expect(result[0].start).toEqual(new Date('2024-01-01T10:00:00'));
      expect(result[0].end).toEqual(new Date('2024-01-01T12:00:00'));
    });

    it('should not merge non-overlapping intervals', () => {
      const intervals: TimeInterval[] = [
        { start: new Date('2024-01-01T10:00:00'), end: new Date('2024-01-01T11:00:00') },
        { start: new Date('2024-01-01T12:00:00'), end: new Date('2024-01-01T13:00:00') },
      ];
      const result = mergeOverlappingIntervals(intervals);
      expect(result.length).toBe(2);
    });

    it('should handle empty array', () => {
      const result = mergeOverlappingIntervals([]);
      expect(result).toEqual([]);
    });

    it('should handle single interval', () => {
      const intervals: TimeInterval[] = [
        { start: new Date('2024-01-01T10:00:00'), end: new Date('2024-01-01T11:00:00') },
      ];
      const result = mergeOverlappingIntervals(intervals);
      expect(result.length).toBe(1);
    });
  });
});
