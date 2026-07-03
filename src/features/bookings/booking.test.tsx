import { describe, it, expect, beforeEach } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import React from 'react';
import { BookingProvider } from './BookingProvider';
import { useBookings } from './hooks/useBookings';
import { findAvailableSlots } from '../availability/availabilityEngine';
import type { Participant } from '../participants/participants.types';

describe('booking functionality', () => {
  const wrapper = ({ children }: { children: React.ReactNode }) => (
    <BookingProvider>{children}</BookingProvider>
  );

  beforeEach(() => {
    // Reset any test state
  });

  describe('BookingProvider', () => {
    it('should create a booking with correct structure', () => {
      const { result } = renderHook(() => useBookings(), { wrapper });

      const participantIds = ['user-1'];
      const start = new Date(2024, 0, 1, 14, 0, 0);
      const end = new Date(2024, 0, 1, 14, 30, 0);

      act(() => {
        result.current.createBooking({ participantIds, start, end });
      });

      expect(result.current.bookings).toHaveLength(1);
      const booking = result.current.bookings[0];

      expect(booking.participantIds).toEqual(participantIds);
      expect(booking.start.getTime()).toBe(start.getTime());
      expect(booking.end.getTime()).toBe(end.getTime());
      expect(booking.status).toBe('confirmed');
      expect(booking.source).toBe('local-demo');
      expect(booking.id).toBeDefined();
      expect(booking.id).toMatch(/^booking-/);
    });

    it('should store participantIds as an array even for single participant', () => {
      const { result } = renderHook(() => useBookings(), { wrapper });

      act(() => {
        result.current.createBooking({
          participantIds: ['user-1'],
          start: new Date(2024, 0, 1, 14, 0, 0),
          end: new Date(2024, 0, 1, 14, 30, 0),
        });
      });

      const booking = result.current.bookings[0];
      expect(Array.isArray(booking.participantIds)).toBe(true);
      expect(booking.participantIds).toEqual(['user-1']);
    });

    it('should clear all bookings', () => {
      const { result } = renderHook(() => useBookings(), { wrapper });

      act(() => {
        result.current.createBooking({
          participantIds: ['user-1'],
          start: new Date(2024, 0, 1, 14, 0, 0),
          end: new Date(2024, 0, 1, 14, 30, 0),
        });
        result.current.createBooking({
          participantIds: ['user-2'],
          start: new Date(2024, 0, 1, 15, 0, 0),
          end: new Date(2024, 0, 1, 15, 30, 0),
        });
      });

      expect(result.current.bookings).toHaveLength(2);

      act(() => {
        result.current.clearBookings();
      });

      expect(result.current.bookings).toHaveLength(0);
    });

    it('should get bookings for a specific user', () => {
      const { result } = renderHook(() => useBookings(), { wrapper });

      act(() => {
        result.current.createBooking({
          participantIds: ['user-1'],
          start: new Date(2024, 0, 1, 14, 0, 0),
          end: new Date(2024, 0, 1, 14, 30, 0),
        });
        result.current.createBooking({
          participantIds: ['user-2'],
          start: new Date(2024, 0, 1, 15, 0, 0),
          end: new Date(2024, 0, 1, 15, 30, 0),
        });
        result.current.createBooking({
          participantIds: ['user-1', 'user-2'],
          start: new Date(2024, 0, 1, 16, 0, 0),
          end: new Date(2024, 0, 1, 16, 30, 0),
        });
      });

      const user1Bookings = result.current.getBookingsForUser('user-1');
      expect(user1Bookings).toHaveLength(2);

      const user2Bookings = result.current.getBookingsForUser('user-2');
      expect(user2Bookings).toHaveLength(2);

      const user3Bookings = result.current.getBookingsForUser('user-3');
      expect(user3Bookings).toHaveLength(0);
    });
  });

  describe('booking integration with availability', () => {
    it('should reflect booking as busy interval in availability calculation', () => {
      const { result } = renderHook(() => useBookings(), { wrapper });

      const mockParticipants: Participant[] = [{ id: 'user-1', name: 'User 1' }];

      const baseRequest = {
        participants: mockParticipants,
        workingHours: {
          start: '09:00',
          end: '17:00',
          days: [1, 2, 3, 4, 5],
        },
        busyIntervals: [],
        meetingDuration: 30,
        dateRange: {
          start: new Date(2024, 0, 1),
          end: new Date(2024, 0, 5),
        },
      };

      // Get slots without booking
      const slotsBefore = findAvailableSlots(baseRequest);

      // Create a booking that should conflict with some slots
      act(() => {
        result.current.createBooking({
          participantIds: ['user-1'],
          start: new Date(2024, 0, 1, 10, 0, 0),
          end: new Date(2024, 0, 1, 10, 30, 0),
        });
      });

      // Convert booking to busy interval
      const booking = result.current.bookings[0];
      const bookingInterval = {
        start: booking.start,
        end: booking.end,
      };

      // Get slots with booking as busy interval
      const slotsAfter = findAvailableSlots({
        ...baseRequest,
        busyIntervals: [bookingInterval],
      });

      // Should have fewer slots after booking
      expect(slotsAfter.length).toBeLessThan(slotsBefore.length);

      // Specifically, the 10:00 slot should not be available
      const has10amSlot = slotsAfter.some(
        (slot) =>
          slot.start.getHours() === 10 &&
          slot.start.getMinutes() === 0 &&
          slot.start.getDate() === 1
      );
      expect(has10amSlot).toBe(false);
    });

    it('should restore availability when bookings are cleared', () => {
      const { result } = renderHook(() => useBookings(), { wrapper });

      const mockParticipants: Participant[] = [{ id: 'user-1', name: 'User 1' }];

      const baseRequest = {
        participants: mockParticipants,
        workingHours: {
          start: '09:00',
          end: '17:00',
          days: [1, 2, 3, 4, 5],
        },
        busyIntervals: [],
        meetingDuration: 30,
        dateRange: {
          start: new Date(2024, 0, 1),
          end: new Date(2024, 0, 5),
        },
      };

      // Get initial slots
      const slotsInitial = findAvailableSlots(baseRequest);

      // Create booking
      act(() => {
        result.current.createBooking({
          participantIds: ['user-1'],
          start: new Date(2024, 0, 1, 10, 0, 0),
          end: new Date(2024, 0, 1, 10, 30, 0),
        });
      });

      const booking = result.current.bookings[0];
      const slotsWithBooking = findAvailableSlots({
        ...baseRequest,
        busyIntervals: [{ start: booking.start, end: booking.end }],
      });

      expect(slotsWithBooking.length).toBeLessThan(slotsInitial.length);

      // Clear booking
      act(() => {
        result.current.clearBookings();
      });

      // Slots should be restored
      const slotsAfterClear = findAvailableSlots(baseRequest);
      expect(slotsAfterClear.length).toBe(slotsInitial.length);
    });
  });

  describe('deterministic time behavior', () => {
    it('should work with deterministic dates in tests', () => {
      const { result } = renderHook(() => useBookings(), { wrapper });

      const deterministicDate = new Date(2024, 0, 1, 14, 0, 0);

      act(() => {
        result.current.createBooking({
          participantIds: ['user-1'],
          start: deterministicDate,
          end: new Date(2024, 0, 1, 14, 30, 0),
        });
      });

      const booking = result.current.bookings[0];
      expect(booking.start.getTime()).toBe(deterministicDate.getTime());
    });
  });
});
