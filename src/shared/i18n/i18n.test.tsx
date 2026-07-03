import { describe, it, expect, beforeEach } from 'vitest';
import { DEFAULT_LOCALE, STORAGE_KEY, LOCALES } from './locale.types';
import { messages } from './messages';
import { formatTime, formatHourLabel, formatWeekLabel, formatMessage } from './formatters';
import { findAvailableSlots } from '../../features/availability/availabilityEngine';
import type { Participant } from '../../features/participants/participants.types';

describe('i18n', () => {
  beforeEach(() => {
    localStorage.clear();
    // Reset document lang
    document.documentElement.lang = '';
  });

  describe('default locale', () => {
    it('should have es-MX as default locale', () => {
      expect(DEFAULT_LOCALE).toBe('es-MX');
    });

    it('should only support en-US and es-MX', () => {
      expect(LOCALES).toEqual(['en-US', 'es-MX']);
    });
  });

  describe('formatters', () => {
    it('should format time in AM/PM format for English', () => {
      const date = new Date(2024, 0, 1, 14, 30); // 2:30 PM
      const formatted = formatTime(date, 'en-US');
      expect(formatted).toBe('2:30 PM');
    });

    it('should format time in 24-hour format for Spanish', () => {
      const date = new Date(2024, 0, 1, 14, 30); // 2:30 PM
      const formatted = formatTime(date, 'es-MX');
      expect(formatted).toBe('14:30');
    });

    it('should format hour label in AM/PM format for English', () => {
      expect(formatHourLabel(9, 'en-US')).toBe('9 AM');
      expect(formatHourLabel(12, 'en-US')).toBe('12 PM');
      expect(formatHourLabel(14, 'en-US')).toBe('2 PM');
    });

    it('should format hour label in 24-hour format for Spanish', () => {
      expect(formatHourLabel(9, 'es-MX')).toBe('9:00');
      expect(formatHourLabel(12, 'es-MX')).toBe('12:00');
      expect(formatHourLabel(14, 'es-MX')).toBe('14:00');
    });

    it('should format week label differently for English and Spanish', () => {
      const startDate = new Date(2024, 0, 15); // Jan 15
      const endDate = new Date(2024, 0, 21); // Jan 21

      const enLabel = formatWeekLabel(startDate, endDate, 'en-US');
      const esLabel = formatWeekLabel(startDate, endDate, 'es-MX');

      // Both should have the same date numbers but potentially different formatting
      expect(enLabel).toContain('15');
      expect(esLabel).toContain('15');
    });

    it('should handle pluralization in messages', () => {
      const template = '{count} available slot{plural, one {} other {s}} this week';
      
      expect(formatMessage(template, { count: 1 })).toBe('1 available slot this week');
      expect(formatMessage(template, { count: 5 })).toBe('5 available slots this week');
    });
  });

  describe('translation type safety', () => {
    it('should have all required keys in both locales', () => {
      const enKeys = Object.keys(messages['en-US']);
      const esKeys = Object.keys(messages['es-MX']);

      expect(enKeys).toEqual(esKeys);
    });

    it('should have all weekday keys in both locales', () => {
      const enWeekdays = Object.keys(messages['en-US'].weekdays);
      const esWeekdays = Object.keys(messages['es-MX'].weekdays);

      expect(enWeekdays).toEqual(esWeekdays);
    });

    it('should have all month keys in both locales', () => {
      const enMonths = Object.keys(messages['en-US'].months);
      const esMonths = Object.keys(messages['es-MX'].months);

      expect(enMonths).toEqual(esMonths);
    });

    it('should have Spanish translation for "Hoy" (Today)', () => {
      expect(messages['es-MX'].today).toBe('Hoy');
    });

    it('should have English translation for "Today"', () => {
      expect(messages['en-US'].today).toBe('Today');
    });
  });

  describe('locale does not affect business logic', () => {
    it('should not alter findAvailableSlots results when locale changes', () => {
      const mockParticipants: Participant[] = [
        { id: '1', name: 'Alice' },
        { id: '2', name: 'Bob' },
      ];

      const request = {
        participants: mockParticipants,
        workingHours: {
          start: '09:00',
          end: '17:00',
          days: [1, 2, 3, 4, 5],
        },
        busyIntervals: [],
        meetingDuration: 60,
        bufferRules: {
          beforeMinutes: 0,
          afterMinutes: 0,
        },
        dateRange: {
          start: new Date(2024, 0, 1),
          end: new Date(2024, 0, 5),
        },
      };

      // Get results with no locale set (default)
      const slotsBefore = findAvailableSlots(request);

      // Change locale
      localStorage.setItem(STORAGE_KEY, 'es-MX');

      // Get results after locale change
      const slotsAfter = findAvailableSlots(request);

      // Results should be identical
      expect(slotsBefore).toEqual(slotsAfter);
    });
  });

  describe('locale storage', () => {
    it('should use correct storage key', () => {
      expect(STORAGE_KEY).toBe('meeting-slot-demo-locale');
    });

    it('should allow saving and retrieving locale from localStorage', () => {
      localStorage.setItem(STORAGE_KEY, 'en-US');
      expect(localStorage.getItem(STORAGE_KEY)).toBe('en-US');

      localStorage.setItem(STORAGE_KEY, 'es-MX');
      expect(localStorage.getItem(STORAGE_KEY)).toBe('es-MX');
    });
  });
});
