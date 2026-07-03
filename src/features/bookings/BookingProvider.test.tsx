import { describe, it, expect } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { BookingProvider } from './BookingProvider';
import { useBookings } from './useBookings';

describe('BookingProvider', () => {
  it('should create a booking successfully', () => {
    const wrapper = ({ children }: { children: React.ReactNode }) => (
      <BookingProvider>{children}</BookingProvider>
    );

    const { result } = renderHook(() => useBookings(), { wrapper });

    const startTime = new Date('2024-01-15T11:00:00');
    const endTime = new Date('2024-01-15T11:30:00');

    act(() => {
      result.current.createBooking(['user1'], startTime, endTime);
    });

    expect(result.current.bookings.length).toBe(1);
    expect(result.current.bookings[0].participantIds).toEqual(['user1']);
    expect(result.current.bookings[0].status).toBe('confirmed');
    expect(result.current.bookings[0].source).toBe('local-demo');
  });

  it('should cancel a booking successfully', () => {
    const wrapper = ({ children }: { children: React.ReactNode }) => (
      <BookingProvider>{children}</BookingProvider>
    );

    const { result } = renderHook(() => useBookings(), { wrapper });

    const startTime = new Date('2024-01-15T11:00:00');
    const endTime = new Date('2024-01-15T11:30:00');

    act(() => {
      const booking = result.current.createBooking(['user1'], startTime, endTime);
      result.current.cancelBooking(booking.id);
    });

    expect(result.current.bookings.length).toBe(0);
  });

  it('should reset all bookings', () => {
    const wrapper = ({ children }: { children: React.ReactNode }) => (
      <BookingProvider>{children}</BookingProvider>
    );

    const { result } = renderHook(() => useBookings(), { wrapper });

    act(() => {
      result.current.createBooking(['user1'], new Date('2024-01-15T11:00:00'), new Date('2024-01-15T11:30:00'));
      result.current.createBooking(['user2'], new Date('2024-01-15T12:00:00'), new Date('2024-01-15T12:30:00'));
    });

    expect(result.current.bookings.length).toBe(2);

    act(() => {
      result.current.resetBookings();
    });

    expect(result.current.bookings.length).toBe(0);
  });

  it('should get bookings for a specific user', () => {
    const wrapper = ({ children }: { children: React.ReactNode }) => (
      <BookingProvider>{children}</BookingProvider>
    );

    const { result } = renderHook(() => useBookings(), { wrapper });

    act(() => {
      result.current.createBooking(['user1'], new Date('2024-01-15T11:00:00'), new Date('2024-01-15T11:30:00'));
      result.current.createBooking(['user2'], new Date('2024-01-15T12:00:00'), new Date('2024-01-15T12:30:00'));
      result.current.createBooking(['user1', 'user2'], new Date('2024-01-15T13:00:00'), new Date('2024-01-15T13:30:00'));
    });

    const user1Bookings = result.current.getBookingsForUser('user1');
    expect(user1Bookings.length).toBe(2);

    const user2Bookings = result.current.getBookingsForUser('user2');
    expect(user2Bookings.length).toBe(2);
  });

  it('should get bookings as intervals', () => {
    const wrapper = ({ children }: { children: React.ReactNode }) => (
      <BookingProvider>{children}</BookingProvider>
    );

    const { result } = renderHook(() => useBookings(), { wrapper });

    const startTime = new Date('2024-01-15T11:00:00');
    const endTime = new Date('2024-01-15T11:30:00');

    act(() => {
      result.current.createBooking(['user1'], startTime, endTime);
    });

    const intervals = result.current.getBookingsAsIntervals();
    expect(intervals.length).toBe(1);
    expect(intervals[0].start.getTime()).toBe(startTime.getTime());
    expect(intervals[0].end.getTime()).toBe(endTime.getTime());
  });

  it('should exclude cancelled bookings from intervals', () => {
    const wrapper = ({ children }: { children: React.ReactNode }) => (
      <BookingProvider>{children}</BookingProvider>
    );

    const { result } = renderHook(() => useBookings(), { wrapper });

    act(() => {
      const booking1 = result.current.createBooking(['user1'], new Date('2024-01-15T11:00:00'), new Date('2024-01-15T11:30:00'));
      result.current.createBooking(['user2'], new Date('2024-01-15T12:00:00'), new Date('2024-01-15T12:30:00'));
      result.current.cancelBooking(booking1.id);
    });

    const intervals = result.current.getBookingsAsIntervals();
    expect(intervals.length).toBe(1);
  });

  it('should store participantIds as array even for single participant', () => {
    const wrapper = ({ children }: { children: React.ReactNode }) => (
      <BookingProvider>{children}</BookingProvider>
    );

    const { result } = renderHook(() => useBookings(), { wrapper });

    act(() => {
      result.current.createBooking(['user1'], new Date('2024-01-15T11:00:00'), new Date('2024-01-15T11:30:00'));
    });

    expect(result.current.bookings[0].participantIds).toEqual(['user1']);
    expect(Array.isArray(result.current.bookings[0].participantIds)).toBe(true);
  });

  it('should generate unique booking IDs', () => {
    const wrapper = ({ children }: { children: React.ReactNode }) => (
      <BookingProvider>{children}</BookingProvider>
    );

    const { result } = renderHook(() => useBookings(), { wrapper });

    act(() => {
      result.current.createBooking(['user1'], new Date('2024-01-15T11:00:00'), new Date('2024-01-15T11:30:00'));
      result.current.createBooking(['user2'], new Date('2024-01-15T12:00:00'), new Date('2024-01-15T12:30:00'));
    });

    const ids = result.current.bookings.map(b => b.id);
    expect(new Set(ids).size).toBe(2);
  });
});
