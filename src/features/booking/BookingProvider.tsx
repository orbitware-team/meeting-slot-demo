import { useState, useMemo, type ReactNode } from 'react';
import type { Booking, BookingContextValue } from './booking.types';
import type { TimeInterval } from '../../shared/time/time.types';
import { BookingContext } from './bookingContext';

export function BookingProvider({ children }: { children: ReactNode }) {
  const [bookings, setBookings] = useState<Booking[]>([]);

  const addBooking = useMemo(() => {
    return (booking: Omit<Booking, 'id' | 'status' | 'source'>) => {
      const newBooking: Booking = {
        ...booking,
        id: `booking-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
        status: 'confirmed',
        source: 'local-demo',
      };
      setBookings((prev) => [...prev, newBooking]);
    };
  }, []);

  const removeBooking = useMemo(() => {
    return (bookingId: string) => {
      setBookings((prev) => prev.filter((b) => b.id !== bookingId));
    };
  }, []);

  const clearBookings = useMemo(() => {
    return () => {
      setBookings([]);
    };
  }, []);

  const getBookingsAsIntervals = useMemo(() => {
    return (): TimeInterval[] => {
      return bookings.map((booking) => ({
        start: new Date(booking.start),
        end: new Date(booking.end),
      }));
    };
  }, [bookings]);

  const hasBookingForSlot = useMemo(() => {
    return (start: Date, end: Date): boolean => {
      return bookings.some((booking) => {
        const bookingStart = new Date(booking.start);
        const bookingEnd = new Date(booking.end);
        return (
          bookingStart.getTime() === start.getTime() &&
          bookingEnd.getTime() === end.getTime()
        );
      });
    };
  }, [bookings]);

  const value: BookingContextValue = useMemo(
    () => ({
      bookings,
      addBooking,
      removeBooking,
      clearBookings,
      getBookingsAsIntervals,
      hasBookingForSlot,
    }),
    [bookings, addBooking, removeBooking, clearBookings, getBookingsAsIntervals, hasBookingForSlot]
  );

  return <BookingContext value={value}>{children}</BookingContext>;
}
