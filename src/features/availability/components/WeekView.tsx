import { useState } from 'react';
import { useUser } from '../../users/useUser';
import { useAvailability } from '../hooks/useAvailability';
import { useBookings } from '../../booking/useBookings';
import { findEarliestAvailableSlot } from '../../booking/bookingUtils';
import { DayColumn } from './DayColumn';
import { TimeGrid } from './TimeGrid';
import { BookingDialog } from '../../booking/components/BookingDialog';
import { useTranslations, useLocale, formatWeekLabel } from '../../../shared/i18n';
import type { AvailableSlot } from '../availability.types';

export function WeekView() {
  const { currentUser } = useUser();
  const [weekOffset, setWeekOffset] = useState(0);
  const { bookings, addBooking, getBookingsAsIntervals, clearBookings } = useBookings();
  const [selectedSlot, setSelectedSlot] = useState<AvailableSlot | null>(null);
  const [showDialog, setShowDialog] = useState(false);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  
  const bookingIntervals = getBookingsAsIntervals();
  const { days, slotsByDay, allSlots } = useAvailability(currentUser, weekOffset, bookingIntervals);
  const t = useTranslations();
  const { locale } = useLocale();

  const weekLabel = formatWeekLabel(days, locale);

  const handleSlotSelect = (slot: AvailableSlot) => {
    setSelectedSlot(slot);
    setShowDialog(true);
  };

  const handleBookingConfirm = () => {
    if (selectedSlot) {
      addBooking({
        participantIds: [currentUser.id],
        start: selectedSlot.start.toISOString(),
        end: selectedSlot.end.toISOString(),
      });
      setShowDialog(false);
      setSelectedSlot(null);
      setSuccessMessage(t.calendar.bookingSuccess);
      setTimeout(() => setSuccessMessage(null), 3000);
    }
  };

  const handleBookingCancel = () => {
    setShowDialog(false);
    setSelectedSlot(null);
  };

  const handleBookFirstAvailable = () => {
    const earliestSlot = findEarliestAvailableSlot(allSlots);
    if (earliestSlot) {
      addBooking({
        participantIds: [currentUser.id],
        start: earliestSlot.start.toISOString(),
        end: earliestSlot.end.toISOString(),
      });
      setSuccessMessage(t.calendar.bookingSuccess);
      setTimeout(() => setSuccessMessage(null), 3000);
    } else {
      setErrorMessage(t.calendar.noAvailableSlots);
      setTimeout(() => setErrorMessage(null), 3000);
    }
  };

  const handleClearBookings = () => {
    clearBookings();
    setSuccessMessage(t.calendar.bookingsCleared);
    setTimeout(() => setSuccessMessage(null), 3000);
  };

  return (
    <div className="week-view">
      <div className="week-view__header">
        <button className="week-nav-btn" onClick={() => setWeekOffset((o) => o - 1)} aria-label={t.calendar.previousWeek}>
          &larr;
        </button>
        <div className="week-view__title">
          <h2>{weekLabel}</h2>
          <p className="week-view__summary">
            {allSlots.length} {allSlots.length !== 1 ? t.calendar.availableSlots : t.calendar.availableSlot}
          </p>
        </div>
        <button className="week-nav-btn" onClick={() => setWeekOffset((o) => o + 1)} aria-label={t.calendar.nextWeek}>
          &rarr;
        </button>
        {weekOffset !== 0 && (
          <button className="week-nav-btn week-nav-btn--today" onClick={() => setWeekOffset(0)}>
            {t.calendar.today}
          </button>
        )}
      </div>
      
      <div className="week-view__actions">
        <button 
          className="week-view__action-btn week-view__action-btn--primary"
          onClick={handleBookFirstAvailable}
          disabled={allSlots.length === 0}
        >
          {t.calendar.bookFirstSlot}
        </button>
        {bookings.length > 0 && (
          <button 
            className="week-view__action-btn week-view__action-btn--secondary"
            onClick={handleClearBookings}
          >
            {t.calendar.clearBookings}
          </button>
        )}
      </div>

      {successMessage && (
        <div className="week-view__message week-view__message--success">
          {successMessage}
        </div>
      )}

      {errorMessage && (
        <div className="week-view__message week-view__message--error">
          {errorMessage}
        </div>
      )}

      <div className="week-view__grid">
        <TimeGrid user={currentUser} />
        <div className="week-view__columns">
          {days.map((day) => {
            const key = day.toDateString();
            return (
              <DayColumn
                key={key}
                date={day}
                slots={slotsByDay.get(key) ?? []}
                user={currentUser}
                bookings={bookingIntervals}
                selectedSlot={selectedSlot}
                onSlotSelect={handleSlotSelect}
              />
            );
          })}
        </div>
      </div>

      {showDialog && selectedSlot && (
        <BookingDialog
          slot={selectedSlot}
          user={currentUser}
          onConfirm={handleBookingConfirm}
          onCancel={handleBookingCancel}
        />
      )}
    </div>
  );
}
