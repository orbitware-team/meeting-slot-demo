import { useState } from 'react';
import type { AvailableSlot } from '../../availability/availability.types';
import type { DemoProfile } from '../../users/user.types';
import { useBookings } from '../hooks/useBookings';
import { useTranslations } from '../../../shared/i18n';
import { findEarliestValidSlot } from '../../../shared/time/bookingTimeUtils';

interface BookEarliestSlotButtonProps {
  slots: AvailableSlot[];
  user: DemoProfile;
  onBookingCreated?: () => void;
}

export function BookEarliestSlotButton({
  slots,
  user,
  onBookingCreated,
}: BookEarliestSlotButtonProps) {
  const t = useTranslations();
  const { createBooking } = useBookings();
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const handleBookEarliest = () => {
    const earliestSlot = findEarliestValidSlot(slots);

    if (!earliestSlot) {
      setMessage({ type: 'error', text: t.noAvailableSlots });
      setTimeout(() => setMessage(null), 3000);
      return;
    }

    createBooking({
      participantIds: [user.id],
      start: earliestSlot.start,
      end: earliestSlot.end,
    });

    setMessage({ type: 'success', text: t.bookingSuccess });
    setTimeout(() => setMessage(null), 3000);

    onBookingCreated?.();
  };

  return (
    <div className="book-earliest-container">
      <button
        onClick={handleBookEarliest}
        className="book-earliest-btn"
        aria-label={t.bookEarliestSlot}
      >
        {t.bookEarliestSlot}
      </button>
      {message && (
        <div className={`book-earliest-message book-earliest-message--${message.type}`}>
          {message.text}
        </div>
      )}
    </div>
  );
}
