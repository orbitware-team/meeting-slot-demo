import { describe, it, expect } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { BookingProvider, useBookings } from '../../booking';
import { useAvailability } from './useAvailability';
import type { DemoProfile } from '../../users/user.types';
import type { ReactNode } from 'react';

describe('useAvailability with bookings', () => {
  it('should include booking intervals in availability calculation', () => {
    const testUser: DemoProfile = {
      id: 'test-user',
      name: 'Test User',
      email: 'test@example.com',
      avatar: 'TU',
      timezone: 'America/New_York',
      workingHours: { start: '09:00', end: '17:00', days: [1, 2, 3, 4, 5] },
      busyIntervals: [],
    };

    const wrapper = ({ children }: { children: ReactNode }) => (
      <BookingProvider>{children}</BookingProvider>
    );

    const { result: availabilityResult } = renderHook(
      () => useAvailability(testUser, 0, []),
      { wrapper }
    );

    const initialSlotCount = availabilityResult.current.allSlots.length;

    const { result: bookingResult } = renderHook(() => useBookings(), { wrapper });

    // Add a booking that should conflict with available slots
    // Create a booking on Monday at 10:00 AM (within working hours)
    act(() => {
      const weekStart = availabilityResult.current.weekStart;
      const bookingStart = new Date(weekStart);
      bookingStart.setHours(10, 0, 0, 0); // Set to 10:00 AM on Monday
      const bookingEnd = new Date(bookingStart);
      bookingEnd.setHours(10, 30, 0, 0); // 30-minute meeting
      
      bookingResult.current.addBooking({
        participantIds: ['test-user'],
        start: bookingStart.toISOString(),
        end: bookingEnd.toISOString(),
      });
    });

    const bookingIntervals = bookingResult.current.getBookingsAsIntervals();

    const { result: newAvailabilityResult } = renderHook(
      () => useAvailability(testUser, 0, bookingIntervals),
      { wrapper }
    );

    // The new availability should have fewer slots since we added a booking
    expect(newAvailabilityResult.current.allSlots.length).toBeLessThan(initialSlotCount);
  });

  it('should handle empty booking intervals', () => {
    const testUser: DemoProfile = {
      id: 'test-user',
      name: 'Test User',
      email: 'test@example.com',
      avatar: 'TU',
      timezone: 'America/New_York',
      workingHours: { start: '09:00', end: '17:00', days: [1, 2, 3, 4, 5] },
      busyIntervals: [],
    };

    const wrapper = ({ children }: { children: ReactNode }) => (
      <BookingProvider>{children}</BookingProvider>
    );

    const { result } = renderHook(
      () => useAvailability(testUser, 0, []),
      { wrapper }
    );

    expect(result.current.allSlots).toBeDefined();
    expect(Array.isArray(result.current.allSlots)).toBe(true);
  });
});
