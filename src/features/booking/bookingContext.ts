import { createContext } from 'react';
import type { BookingContextValue } from './booking.types';

export const BookingContext = createContext<BookingContextValue | null>(null);
