import { useState, useMemo } from 'react';
import { useUser } from '../../users/useUser';
import { useMultiUserAvailability } from '../hooks/useMultiUserAvailability';
import { useBookings } from '../../bookings/useBookings';
import { findFirstValidSlot } from '../../bookings/bookingValidation';
import { DayColumn } from './DayColumn';
import { TimeGrid } from './TimeGrid';
import { ParticipantSelector } from './ParticipantSelector';
import { BookingConfirmation } from '../../bookings/components';
import { useLocale } from '../../../shared/i18n/useLocale';
import { useTranslations } from '../../../shared/i18n/useTranslations';
import { formatWeekLabel } from '../../../shared/i18n/formatters';
import type { AvailableSlot } from '../availability.types';

export function WeekView() {
  const { currentUser, demoProfiles, guestProfile } = useUser();
  const { bookings, createBooking, resetBookings } = useBookings();
  const [weekOffset, setWeekOffset] = useState(0);
  const [selectedSlot, setSelectedSlot] = useState<AvailableSlot | null>(null);
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [selectedParticipantIds, setSelectedParticipantIds] = useState<string[]>([currentUser.id]);
  
  const { locale } = useLocale();
  const t = useTranslations();

  // Get all available profiles for selection
  const allProfiles = useMemo(() => [guestProfile, ...demoProfiles], [guestProfile, demoProfiles]);
  
  // Get selected user profiles
  const selectedUsers = useMemo(() => {
    return allProfiles.filter(p => selectedParticipantIds.includes(p.id));
  }, [allProfiles, selectedParticipantIds]);

  // Calculate multi-user availability
  const { days, slotsByDay, allSlots, participantCount } = useMultiUserAvailability(
    selectedUsers,
    bookings,
    weekOffset,
    30
  );

  const weekLabel = formatWeekLabel(days, locale);

  // Get booking intervals for the first selected user (for display purposes)
  const bookingIntervals = useMemo(() => {
    return bookings
      .filter(b => b.status === 'confirmed' && b.participantIds.some(id => selectedParticipantIds.includes(id)))
      .map(b => ({ start: b.start, end: b.end }));
  }, [bookings, selectedParticipantIds]);

  const handleSlotSelect = (slot: AvailableSlot) => {
    setSelectedSlot(slot);
    setShowConfirmation(true);
    setErrorMessage(null);
  };

  const handleConfirmBooking = () => {
    if (selectedSlot) {
      createBooking(selectedParticipantIds, selectedSlot.start, selectedSlot.end);
      setShowConfirmation(false);
      setSelectedSlot(null);
      const message = participantCount > 1 
        ? t.booking.bookingSuccessMulti(participantCount)
        : t.booking.bookingSuccess;
      setSuccessMessage(message);
      setTimeout(() => setSuccessMessage(null), 3000);
    }
  };

  const handleCancelBooking = () => {
    setShowConfirmation(false);
    setSelectedSlot(null);
  };

  const handleBookFirstAvailable = () => {
    const firstValid = findFirstValidSlot(allSlots);
    if (firstValid) {
      setSelectedSlot(firstValid);
      setShowConfirmation(true);
      setErrorMessage(null);
    } else {
      const message = participantCount > 1
        ? t.booking.noValidSlotsMulti(participantCount)
        : t.booking.noValidSlots;
      setErrorMessage(message);
      setTimeout(() => setErrorMessage(null), 3000);
    }
  };

  const handleResetBookings = () => {
    resetBookings();
    setSuccessMessage(null);
    setErrorMessage(null);
  };

  return (
    <div className="week-view">
      <div className="week-view__header">
        <button className="week-nav-btn" onClick={() => setWeekOffset((o) => o - 1)} aria-label={t.weekView.previousWeek}>
          &larr;
        </button>
        <div className="week-view__title">
          <h2>{weekLabel}</h2>
          <p className="week-view__summary">
            {t.weekView.availableSlots(allSlots.length)}
          </p>
        </div>
        <button className="week-nav-btn" onClick={() => setWeekOffset((o) => o + 1)} aria-label={t.weekView.nextWeek}>
          &rarr;
        </button>
        {weekOffset !== 0 && (
          <button className="week-nav-btn week-nav-btn--today" onClick={() => setWeekOffset(0)}>
            {t.common.today}
          </button>
        )}
      </div>

      <ParticipantSelector
        availableProfiles={allProfiles}
        selectedParticipantIds={selectedParticipantIds}
        onSelectionChange={setSelectedParticipantIds}
      />
      
      <div className="week-view__actions">
        <button 
          className="booking-action-btn booking-action-btn--primary"
          onClick={handleBookFirstAvailable}
          aria-label={t.booking.bookFirstAvailable}
        >
          {t.booking.bookFirstAvailable}
        </button>
        {bookings.length > 0 && (
          <button 
            className="booking-action-btn booking-action-btn--secondary"
            onClick={handleResetBookings}
            aria-label={t.booking.resetAll}
          >
            {t.booking.resetAll}
          </button>
        )}
      </div>

      {successMessage && (
        <div className="booking-message booking-message--success" role="alert">
          {successMessage}
        </div>
      )}

      {errorMessage && (
        <div className="booking-message booking-message--error" role="alert">
          {errorMessage}
        </div>
      )}

      <div className="week-view__grid">
        <TimeGrid user={selectedUsers[0] || currentUser} />
        <div className="week-view__columns">
          {days.map((day) => {
            const key = day.toDateString();
            return (
              <DayColumn
                key={key}
                date={day}
                slots={slotsByDay.get(key) ?? []}
                user={selectedUsers[0] || currentUser}
                bookingIntervals={bookingIntervals}
                selectedSlot={selectedSlot}
                onSlotSelect={handleSlotSelect}
              />
            );
          })}
        </div>
      </div>

      {showConfirmation && selectedSlot && (
        <div className="booking-confirmation-overlay">
          <BookingConfirmation
            slot={selectedSlot}
            user={currentUser}
            selectedUsers={selectedUsers}
            onConfirm={handleConfirmBooking}
            onCancel={handleCancelBooking}
          />
        </div>
      )}
    </div>
  );
}
