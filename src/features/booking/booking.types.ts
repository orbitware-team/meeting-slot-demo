import type { TimeInterval } from '../../shared/time/time.types';

export type BookingStatus = 'confirmed';

export type BookingSource = 'local-demo';

export interface Booking {
  id: string;
  participantIds: string[];
  start: string; // ISO string
  end: string; // ISO string
  status: BookingStatus;
  source: BookingSource;
}

export interface BookingContextValue {
  bookings: Booking[];
  addBooking: (booking: Omit<Booking, 'id' | 'status' | 'source'>) => void;
  removeBooking: (bookingId: string) => void;
  clearBookings: () => void;
  getBookingsAsIntervals: () => TimeInterval[];
  hasBookingForSlot: (start: Date, end: Date) => boolean;
}
