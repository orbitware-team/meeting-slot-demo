import { useState, useMemo, type ReactNode } from 'react';
import type { Booking, BookingState } from './booking.types';
import type { TimeInterval } from '../../shared/time/time.types';
import { BookingContext } from './bookingContext';

export function BookingProvider({ children }: { children: ReactNode }) {
  const [bookings, setBookings] = useState<Booking[]>([]);

  const value = useMemo<BookingState>(() => {
    const createBooking = (participantIds: string[], start: Date, end: Date): Booking => {
      const newBooking: Booking = {
        id: `booking-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
        participantIds,
        start,
        end,
        status: 'confirmed',
        source: 'local-demo',
      };
      
      setBookings(prev => [...prev, newBooking]);
      return newBooking;
    };

    const cancelBooking = (bookingId: string): void => {
      setBookings(prev => prev.filter(b => b.id !== bookingId));
    };

    const resetBookings = (): void => {
      setBookings([]);
    };

    const getBookingsForUser = (userId: string): Booking[] => {
      return bookings.filter(b => b.participantIds.includes(userId));
    };

    const getBookingsAsIntervals = (): TimeInterval[] => {
      return bookings
        .filter(b => b.status === 'confirmed')
        .map(b => ({ start: b.start, end: b.end }));
    };

    return {
      bookings,
      createBooking,
      cancelBooking,
      resetBookings,
      getBookingsForUser,
      getBookingsAsIntervals,
    };
  }, [bookings]);

  return <BookingContext value={value}>{children}</BookingContext>;
}
