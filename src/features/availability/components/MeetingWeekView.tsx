import { useState } from 'react';
import { useUser } from '../../users/useUser';
import { useMultiParticipantAvailability } from '../hooks/useMultiParticipantAvailability';
import { useBookings } from '../../booking/useBookings';
import { findEarliestAvailableSlot } from '../../booking/bookingUtils';
import { MultiParticipantBookingDialog } from '../../booking/components/MultiParticipantBookingDialog';
import { DayColumn } from './DayColumn';
import { TimeGrid } from './TimeGrid';
import { useTranslations, useLocale, formatWeekLabel } from '../../../shared/i18n';
import type { AvailableSlot } from '../availability.types';

const MIN_PARTICIPANTS = 2;
const MAX_PARTICIPANTS = 4;

export function MeetingWeekView() {
  const { demoProfiles, guestProfile } = useUser();
  const [weekOffset, setWeekOffset] = useState(0);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const { bookings, addBooking, getBookingsAsIntervals, clearBookings } = useBookings();
  const [selectedSlot, setSelectedSlot] = useState<AvailableSlot | null>(null);
  const [showDialog, setShowDialog] = useState(false);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  
  const allProfiles = [guestProfile, ...demoProfiles];
  const selectedParticipants = allProfiles.filter((p) => selectedIds.includes(p.id));
  
  const bookingIntervals = getBookingsAsIntervals();
  const { days, slotsByDay, allSlots } = useMultiParticipantAvailability(
    selectedParticipants,
    weekOffset,
    bookingIntervals
  );
  
  const t = useTranslations();
  const { locale } = useLocale();

  const weekLabel = formatWeekLabel(days, locale);

  const toggleParticipant = (id: string) => {
    setSelectedIds((prev) => {
      if (prev.includes(id)) {
        return prev.filter((pid) => pid !== id);
      } else {
        if (prev.length >= MAX_PARTICIPANTS) {
          return prev;
        }
        return [...prev, id];
      }
    });
  };

  const handleSlotSelect = (slot: AvailableSlot) => {
    setSelectedSlot(slot);
    setShowDialog(true);
  };

  const handleBookingConfirm = () => {
    if (selectedSlot && selectedParticipants.length >= MIN_PARTICIPANTS) {
      addBooking({
        participantIds: selectedParticipants.map((p) => p.id),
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
    if (selectedParticipants.length < MIN_PARTICIPANTS) {
      setErrorMessage(t.user.minParticipants);
      setTimeout(() => setErrorMessage(null), 3000);
      return;
    }

    const earliestSlot = findEarliestAvailableSlot(allSlots);
    if (earliestSlot) {
      addBooking({
        participantIds: selectedParticipants.map((p) => p.id),
        start: earliestSlot.start.toISOString(),
        end: earliestSlot.end.toISOString(),
      });
      setSuccessMessage(t.calendar.bookingSuccess);
      setTimeout(() => setSuccessMessage(null), 3000);
    } else {
      setErrorMessage(t.calendar.noCommonSlots);
      setTimeout(() => setErrorMessage(null), 3000);
    }
  };

  const handleClearBookings = () => {
    clearBookings();
    setSuccessMessage(t.calendar.bookingsCleared);
    setTimeout(() => setSuccessMessage(null), 3000);
  };

  const selectedCount = selectedIds.length;

  return (
    <div className="meeting-week-view">
      {/* Participant Picker */}
      <div className="participant-picker">
        <div className="participant-picker__header">
          <span className="participant-picker__label">{t.user.selectParticipants}</span>
          <span className="participant-picker__count">
            {selectedCount} / {MAX_PARTICIPANTS}
          </span>
        </div>
        
        <div className="participant-picker__options">
          {allProfiles.map((profile) => {
            const isSelected = selectedIds.includes(profile.id);
            const displayName = profile.id === 'guest' ? t.user.guest : profile.name;
            
            return (
              <button
                key={profile.id}
                className={`participant-chip ${isSelected ? 'participant-chip--selected' : ''}`}
                onClick={() => toggleParticipant(profile.id)}
                disabled={!isSelected && selectedCount >= MAX_PARTICIPANTS}
                aria-pressed={isSelected}
                aria-label={`${displayName} - ${isSelected ? 'selected' : 'not selected'}`}
              >
                <span className="participant-chip__avatar">{profile.avatar}</span>
                <span className="participant-chip__name">{displayName}</span>
                {isSelected && (
                  <span className="participant-chip__check">✓</span>
                )}
              </button>
            );
          })}
        </div>

        {selectedCount < MIN_PARTICIPANTS && selectedCount > 0 && (
          <div className="participant-picker__error">
            {t.user.minParticipants}
          </div>
        )}

        {selectedCount >= MIN_PARTICIPANTS && (
          <div className="participant-picker__selected">
            <span className="participant-picker__selected-label">{t.user.selectedParticipants}:</span>
            <div className="participant-picker__selected-list">
              {selectedIds.map((id) => {
                const profile = allProfiles.find((p) => p.id === id);
                if (!profile) return null;
                const displayName = profile.id === 'guest' ? t.user.guest : profile.name;
                return (
                  <span key={id} className="participant-picker__selected-item">
                    {displayName}
                  </span>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* Week View */}
      {selectedParticipants.length >= MIN_PARTICIPANTS && (
        <div className="week-view">
          <div className="week-view__header">
            <button className="week-nav-btn" onClick={() => setWeekOffset((o) => o - 1)} aria-label={t.calendar.previousWeek}>
              &larr;
            </button>
            <div className="week-view__title">
              <h2>{weekLabel}</h2>
              <p className="week-view__summary">
                {t.calendar.meetingFor} {selectedParticipants.length} {t.calendar.participants}
                {allSlots.length > 0 && (
                  <> - {allSlots.length} {allSlots.length !== 1 ? t.calendar.availableSlots : t.calendar.availableSlot}</>
                )}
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
            <TimeGrid user={selectedParticipants[0] || guestProfile} />
            <div className="week-view__columns">
              {days.map((day) => {
                const key = day.toDateString();
                return (
                  <DayColumn
                    key={key}
                    date={day}
                    slots={slotsByDay.get(key) ?? []}
                    user={selectedParticipants[0] || guestProfile}
                    bookings={bookingIntervals}
                    selectedSlot={selectedSlot}
                    onSlotSelect={handleSlotSelect}
                  />
                );
              })}
            </div>
          </div>
        </div>
      )}

      {selectedParticipants.length < MIN_PARTICIPANTS && selectedCount > 0 && (
        <div className="meeting-placeholder">
          <p>{t.user.minParticipants}</p>
        </div>
      )}

      {selectedCount === 0 && (
        <div className="meeting-placeholder">
          <p>{t.user.selectParticipants}</p>
        </div>
      )}

      {showDialog && selectedSlot && selectedParticipants.length >= MIN_PARTICIPANTS && (
        <MultiParticipantBookingDialog
          slot={selectedSlot}
          participants={selectedParticipants}
          onConfirm={handleBookingConfirm}
          onCancel={handleBookingCancel}
        />
      )}
    </div>
  );
}
