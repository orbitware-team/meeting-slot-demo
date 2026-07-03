import { useState } from 'react';
import type { AvailableSlot } from '../../availability/availability.types';
import type { DemoProfile } from '../../users/user.types';
import { useTranslations, useLocale, formatTime, formatDate } from '../../../shared/i18n';
import { useBookings } from '../hooks/useBookings';
import { ParticipantSelector } from './ParticipantSelector';

interface BookingConfirmationDialogProps {
  slot: AvailableSlot;
  user: DemoProfile;
  availableProfiles: DemoProfile[];
  onConfirm: () => void;
  onCancel: () => void;
}

export function BookingConfirmationDialog({
  slot,
  user,
  availableProfiles,
  onConfirm,
  onCancel,
}: BookingConfirmationDialogProps) {
  const t = useTranslations();
  const { locale } = useLocale();
  const { createBooking } = useBookings();
  const [isConfirmed, setIsConfirmed] = useState(false);
  const [selectedParticipantIds, setSelectedParticipantIds] = useState<string[]>([user.id]);

  const handleConfirm = () => {
    createBooking({
      participantIds: selectedParticipantIds,
      start: slot.start,
      end: slot.end,
    });
    setIsConfirmed(true);
    onConfirm();
  };

  const duration = Math.round((slot.end.getTime() - slot.start.getTime()) / (1000 * 60));

  if (isConfirmed) {
    return (
      <>
        <div className="booking-dialog-backdrop" onClick={onCancel} />
        <div className="booking-dialog booking-dialog--success">
          <p>{t.bookingSuccess}</p>
          <button onClick={onCancel} className="booking-dialog__close-btn">
            {t.confirm}
          </button>
        </div>
      </>
    );
  }

  return (
    <>
      <div className="booking-dialog-backdrop" onClick={onCancel} />
      <div className="booking-dialog booking-dialog--multi">
        <h3>{t.bookingConfirmation}</h3>
        
        <ParticipantSelector
          availableProfiles={availableProfiles}
          selectedParticipantIds={selectedParticipantIds}
          onSelectionChange={setSelectedParticipantIds}
        />
        
        <div className="booking-dialog__details">
          <div className="booking-dialog__detail">
            <span className="booking-dialog__label">{t.date}:</span>
            <span>{formatDate(slot.start, locale, { weekday: 'long', month: 'long', day: 'numeric' })}</span>
          </div>
          <div className="booking-dialog__detail">
            <span className="booking-dialog__label">{t.time}:</span>
            <span>
              {formatTime(slot.start, locale)} - {formatTime(slot.end, locale)}
            </span>
          </div>
          <div className="booking-dialog__detail">
            <span className="booking-dialog__label">{t.duration}:</span>
            <span>
              {duration} {t.minutes}
            </span>
          </div>
          <div className="booking-dialog__detail">
            <span className="booking-dialog__label">{t.timezone}:</span>
            <span>{user.timezone}</span>
          </div>
        </div>
        
        <div className="booking-dialog__actions">
          <button onClick={onCancel} className="booking-dialog__btn booking-dialog__btn--cancel">
            {t.cancel}
          </button>
          <button onClick={handleConfirm} className="booking-dialog__btn booking-dialog__btn--confirm">
            {t.confirm}
          </button>
        </div>
      </div>
    </>
  );
}
