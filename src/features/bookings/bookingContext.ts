import { createContext } from 'react';
import type { BookingState } from './booking.types';

export const BookingContext = createContext<BookingState | null>(null);
