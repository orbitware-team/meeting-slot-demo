import type { TimeInterval } from '../../shared/time/time.types';

export type BookingStatus = 'confirmed' | 'cancelled';
export type BookingSource = 'local-demo';

export interface Booking {
  id: string;
  participantIds: string[];
  start: Date;
  end: Date;
  status: BookingStatus;
  source: BookingSource;
}

export interface BookingState {
  bookings: Booking[];
  createBooking: (participantIds: string[], start: Date, end: Date) => Booking;
  cancelBooking: (bookingId: string) => void;
  resetBookings: () => void;
  getBookingsForUser: (userId: string) => Booking[];
  getBookingsAsIntervals: () => TimeInterval[];
}
