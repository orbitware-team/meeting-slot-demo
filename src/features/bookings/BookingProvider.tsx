import { useState, useMemo, useCallback, type ReactNode } from 'react';
import type { Booking } from './booking.types';
import { BookingContext } from './bookingContext';

export function BookingProvider({ children }: { children: ReactNode }) {
  const [bookings, setBookings] = useState<Booking[]>([]);

  const createBooking = useCallback((input: { participantIds: string[]; start: Date; end: Date }) => {
    const newBooking: Booking = {
      id: `booking-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      participantIds: input.participantIds,
      start: input.start,
      end: input.end,
      status: 'confirmed',
      source: 'local-demo',
    };
    setBookings((prev) => [...prev, newBooking]);
  }, []);

  const clearBookings = useCallback(() => {
    setBookings([]);
  }, []);

  const getBookingsForUser = useCallback((userId: string): Booking[] => {
    return bookings.filter((booking) => booking.participantIds.includes(userId));
  }, [bookings]);

  const value = useMemo(
    () => ({ bookings, createBooking, clearBookings, getBookingsForUser }),
    [bookings, createBooking, clearBookings, getBookingsForUser]
  );

  return <BookingContext value={value}>{children}</BookingContext>;
}
