import { createContext } from 'react';
import type { Booking } from './booking.types';

interface BookingContextValue {
  bookings: Booking[];
  createBooking: (input: { participantIds: string[]; start: Date; end: Date }) => void;
  clearBookings: () => void;
  getBookingsForUser: (userId: string) => Booking[];
}

export const BookingContext = createContext<BookingContextValue | null>(null);
