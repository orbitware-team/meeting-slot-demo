import { describe, it, expect } from 'vitest';
import { findWorkingHoursIntersection } from './useMultiParticipantAvailability';
import type { DemoProfile } from '../../users/user.types';

describe('useMultiParticipantAvailability', () => {
  describe('findWorkingHoursIntersection', () => {
    it('should find intersection of working hours for multiple participants', () => {
      const participants: DemoProfile[] = [
        {
          id: 'user1',
          name: 'User 1',
          email: 'user1@example.com',
          avatar: 'U1',
          timezone: 'America/New_York',
          workingHours: { start: '09:00', end: '17:00', days: [1, 2, 3, 4, 5] },
          busyIntervals: [],
        },
        {
          id: 'user2',
          name: 'User 2',
          email: 'user2@example.com',
          avatar: 'U2',
          timezone: 'America/Chicago',
          workingHours: { start: '08:00', end: '16:00', days: [1, 2, 3, 4, 5] },
          busyIntervals: [],
        },
      ];

      const result = findWorkingHoursIntersection(participants);

      // Should take the latest start time (09:00) and earliest end time (16:00)
      expect(result.start).toBe('09:00');
      expect(result.end).toBe('16:00');
      expect(result.days).toEqual([1, 2, 3, 4, 5]);
    });

    it('should handle participants with different working days', () => {
      const participants: DemoProfile[] = [
        {
          id: 'user1',
          name: 'User 1',
          email: 'user1@example.com',
          avatar: 'U1',
          timezone: 'America/New_York',
          workingHours: { start: '09:00', end: '17:00', days: [1, 2, 3, 4, 5] },
          busyIntervals: [],
        },
        {
          id: 'user2',
          name: 'User 2',
          email: 'user2@example.com',
          avatar: 'U2',
          timezone: 'America/Chicago',
          workingHours: { start: '09:00', end: '17:00', days: [1, 2, 3, 4] },
          busyIntervals: [],
        },
      ];

      const result = findWorkingHoursIntersection(participants);

      // Should only include common working days (1-4)
      expect(result.days).toEqual([1, 2, 3, 4]);
    });

    it('should return empty days when no common working days exist', () => {
      const participants: DemoProfile[] = [
        {
          id: 'user1',
          name: 'User 1',
          email: 'user1@example.com',
          avatar: 'U1',
          timezone: 'America/New_York',
          workingHours: { start: '09:00', end: '17:00', days: [1, 2, 3] },
          busyIntervals: [],
        },
        {
          id: 'user2',
          name: 'User 2',
          email: 'user2@example.com',
          avatar: 'U2',
          timezone: 'America/Chicago',
          workingHours: { start: '09:00', end: '17:00', days: [4, 5] },
          busyIntervals: [],
        },
      ];

      const result = findWorkingHoursIntersection(participants);

      expect(result.days).toEqual([]);
    });

    it('should handle single participant', () => {
      const participants: DemoProfile[] = [
        {
          id: 'user1',
          name: 'User 1',
          email: 'user1@example.com',
          avatar: 'U1',
          timezone: 'America/New_York',
          workingHours: { start: '09:00', end: '17:00', days: [1, 2, 3, 4, 5] },
          busyIntervals: [],
        },
      ];

      const result = findWorkingHoursIntersection(participants);

      expect(result.start).toBe('09:00');
      expect(result.end).toBe('17:00');
      expect(result.days).toEqual([1, 2, 3, 4, 5]);
    });

    it('should handle different start and end times with minutes', () => {
      const participants: DemoProfile[] = [
        {
          id: 'user1',
          name: 'User 1',
          email: 'user1@example.com',
          avatar: 'U1',
          timezone: 'America/New_York',
          workingHours: { start: '09:30', end: '17:30', days: [1, 2, 3, 4, 5] },
          busyIntervals: [],
        },
        {
          id: 'user2',
          name: 'User 2',
          email: 'user2@example.com',
          avatar: 'U2',
          timezone: 'America/Chicago',
          workingHours: { start: '08:45', end: '16:15', days: [1, 2, 3, 4, 5] },
          busyIntervals: [],
        },
      ];

      const result = findWorkingHoursIntersection(participants);

      // Should take the latest start (09:30) and earliest end (16:15)
      expect(result.start).toBe('09:30');
      expect(result.end).toBe('16:15');
    });
  });
});
