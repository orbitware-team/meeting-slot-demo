import { describe, it, expect, beforeEach } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { BookingProvider, useBookings } from './index';
import type { ReactNode } from 'react';

describe('BookingProvider', () => {
  beforeEach(() => {
    // Reset any state between tests
  });

  it('should provide booking context', () => {
    const wrapper = ({ children }: { children: ReactNode }) => (
      <BookingProvider>{children}</BookingProvider>
    );
    
    const { result } = renderHook(() => useBookings(), { wrapper });
    
    expect(result.current).toBeDefined();
    expect(result.current.bookings).toEqual([]);
    expect(typeof result.current.addBooking).toBe('function');
    expect(typeof result.current.removeBooking).toBe('function');
    expect(typeof result.current.clearBookings).toBe('function');
    expect(typeof result.current.getBookingsAsIntervals).toBe('function');
    expect(typeof result.current.hasBookingForSlot).toBe('function');
  });

  it('should add a booking', () => {
    const wrapper = ({ children }: { children: ReactNode }) => (
      <BookingProvider>{children}</BookingProvider>
    );
    
    const { result } = renderHook(() => useBookings(), { wrapper });
    
    act(() => {
      result.current.addBooking({
        participantIds: ['user1'],
        start: '2024-01-15T10:00:00.000Z',
        end: '2024-01-15T10:30:00.000Z',
      });
    });
    
    expect(result.current.bookings).toHaveLength(1);
    expect(result.current.bookings[0].participantIds).toEqual(['user1']);
    expect(result.current.bookings[0].status).toBe('confirmed');
    expect(result.current.bookings[0].source).toBe('local-demo');
    expect(result.current.bookings[0].id).toBeDefined();
  });

  it('should add multiple bookings', () => {
    const wrapper = ({ children }: { children: ReactNode }) => (
      <BookingProvider>{children}</BookingProvider>
    );
    
    const { result } = renderHook(() => useBookings(), { wrapper });
    
    act(() => {
      result.current.addBooking({
        participantIds: ['user1'],
        start: '2024-01-15T10:00:00.000Z',
        end: '2024-01-15T10:30:00.000Z',
      });
      result.current.addBooking({
        participantIds: ['user1'],
        start: '2024-01-15T11:00:00.000Z',
        end: '2024-01-15T11:30:00.000Z',
      });
    });
    
    expect(result.current.bookings).toHaveLength(2);
  });

  it('should remove a booking by id', () => {
    const wrapper = ({ children }: { children: ReactNode }) => (
      <BookingProvider>{children}</BookingProvider>
    );
    
    const { result } = renderHook(() => useBookings(), { wrapper });
    
    act(() => {
      result.current.addBooking({
        participantIds: ['user1'],
        start: '2024-01-15T10:00:00.000Z',
        end: '2024-01-15T10:30:00.000Z',
      });
    });
    
    const bookingId = result.current.bookings[0].id;
    
    act(() => {
      result.current.removeBooking(bookingId);
    });
    
    expect(result.current.bookings).toHaveLength(0);
  });

  it('should clear all bookings', () => {
    const wrapper = ({ children }: { children: ReactNode }) => (
      <BookingProvider>{children}</BookingProvider>
    );
    
    const { result } = renderHook(() => useBookings(), { wrapper });
    
    act(() => {
      result.current.addBooking({
        participantIds: ['user1'],
        start: '2024-01-15T10:00:00.000Z',
        end: '2024-01-15T10:30:00.000Z',
      });
      result.current.addBooking({
        participantIds: ['user1'],
        start: '2024-01-15T11:00:00.000Z',
        end: '2024-01-15T11:30:00.000Z',
      });
    });
    
    expect(result.current.bookings).toHaveLength(2);
    
    act(() => {
      result.current.clearBookings();
    });
    
    expect(result.current.bookings).toHaveLength(0);
  });

  it('should convert bookings to intervals', () => {
    const wrapper = ({ children }: { children: ReactNode }) => (
      <BookingProvider>{children}</BookingProvider>
    );
    
    const { result } = renderHook(() => useBookings(), { wrapper });
    
    act(() => {
      result.current.addBooking({
        participantIds: ['user1'],
        start: '2024-01-15T10:00:00.000Z',
        end: '2024-01-15T10:30:00.000Z',
      });
    });
    
    const intervals = result.current.getBookingsAsIntervals();
    
    expect(intervals).toHaveLength(1);
    expect(intervals[0].start).toBeInstanceOf(Date);
    expect(intervals[0].end).toBeInstanceOf(Date);
    expect(intervals[0].start.getTime()).toBe(new Date('2024-01-15T10:00:00.000Z').getTime());
    expect(intervals[0].end.getTime()).toBe(new Date('2024-01-15T10:30:00.000Z').getTime());
  });

  it('should check if booking exists for slot', () => {
    const wrapper = ({ children }: { children: ReactNode }) => (
      <BookingProvider>{children}</BookingProvider>
    );
    
    const { result } = renderHook(() => useBookings(), { wrapper });
    
    act(() => {
      result.current.addBooking({
        participantIds: ['user1'],
        start: '2024-01-15T10:00:00.000Z',
        end: '2024-01-15T10:30:00.000Z',
      });
    });
    
    const matchingStart = new Date('2024-01-15T10:00:00.000Z');
    const matchingEnd = new Date('2024-01-15T10:30:00.000Z');
    const differentStart = new Date('2024-01-15T11:00:00.000Z');
    const differentEnd = new Date('2024-01-15T11:30:00.000Z');
    
    expect(result.current.hasBookingForSlot(matchingStart, matchingEnd)).toBe(true);
    expect(result.current.hasBookingForSlot(differentStart, differentEnd)).toBe(false);
  });

  it('should store participantIds as array even with single participant', () => {
    const wrapper = ({ children }: { children: ReactNode }) => (
      <BookingProvider>{children}</BookingProvider>
    );
    
    const { result } = renderHook(() => useBookings(), { wrapper });
    
    act(() => {
      result.current.addBooking({
        participantIds: ['user1'],
        start: '2024-01-15T10:00:00.000Z',
        end: '2024-01-15T10:30:00.000Z',
      });
    });
    
    expect(Array.isArray(result.current.bookings[0].participantIds)).toBe(true);
    expect(result.current.bookings[0].participantIds).toEqual(['user1']);
  });

  it('should handle multiple participants in participantIds', () => {
    const wrapper = ({ children }: { children: ReactNode }) => (
      <BookingProvider>{children}</BookingProvider>
    );
    
    const { result } = renderHook(() => useBookings(), { wrapper });
    
    act(() => {
      result.current.addBooking({
        participantIds: ['user1', 'user2', 'user3'],
        start: '2024-01-15T10:00:00.000Z',
        end: '2024-01-15T10:30:00.000Z',
      });
    });
    
    expect(result.current.bookings[0].participantIds).toEqual(['user1', 'user2', 'user3']);
  });
});
