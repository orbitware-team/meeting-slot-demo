import { useContext } from 'react';
import { BookingContext } from './bookingContext';
import type { BookingState } from './booking.types';

export function useBookings(): BookingState {
  const context = useContext(BookingContext);
  if (!context) {
    throw new Error('useBookings must be used within a BookingProvider');
  }
  return context;
}
