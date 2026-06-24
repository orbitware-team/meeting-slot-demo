import type { AvailableSlot } from '../../availability/availability.types';
import type { DemoProfile } from '../../users/user.types';
import { useTranslations, useLocale, formatSlotTime, formatDayName, formatMonthName } from '../../../shared/i18n';

interface MultiParticipantBookingDialogProps {
  slot: AvailableSlot | null;
  participants: DemoProfile[];
  onConfirm: () => void;
  onCancel: () => void;
}

export function MultiParticipantBookingDialog({ 
  slot, 
  participants, 
  onConfirm, 
  onCancel 
}: MultiParticipantBookingDialogProps) {
  const t = useTranslations();
  const { locale } = useLocale();

  if (!slot || participants.length === 0) {
    return null;
  }

  const startTime = formatSlotTime(slot.start, locale);
  const endTime = formatSlotTime(slot.end, locale);
  const dayName = formatDayName(slot.start, locale);
  const monthName = formatMonthName(slot.start, locale);
  const dateStr = `${monthName} ${slot.start.getDate()}`;
  const durationMinutes = Math.round((slot.end.getTime() - slot.start.getTime()) / (1000 * 60));

  return (
    <div className="booking-dialog-overlay" onClick={onCancel}>
      <div className="booking-dialog" onClick={(e) => e.stopPropagation()}>
        <h3 className="booking-dialog__title">{t.calendar.confirmBooking}</h3>
        
        <div className="booking-dialog__details">
          <div className="booking-dialog__detail">
            <span className="booking-dialog__label">{t.calendar.participants}</span>
            <div className="booking-dialog__participants">
              {participants.map((participant) => (
                <div key={participant.id} className="booking-dialog__participant">
                  <span className="booking-dialog__participant-avatar">
                    {participant.avatar}
                  </span>
                  <span className="booking-dialog__participant-name">
                    {participant.name}
                  </span>
                </div>
              ))}
            </div>
          </div>
          
          <div className="booking-dialog__detail">
            <span className="booking-dialog__label">{t.calendar.selectedSlot}</span>
            <span className="booking-dialog__value">
              {dayName}, {dateStr}
            </span>
          </div>
          
          <div className="booking-dialog__detail">
            <span className="booking-dialog__label">{t.calendar.duration}</span>
            <span className="booking-dialog__value">
              {startTime} - {endTime} ({durationMinutes} min)
            </span>
          </div>
          
          <div className="booking-dialog__detail">
            <span className="booking-dialog__label">{t.calendar.timezone}</span>
            <span className="booking-dialog__value">{participants[0].timezone}</span>
          </div>
        </div>

        <div className="booking-dialog__actions">
          <button className="booking-dialog__button booking-dialog__button--cancel" onClick={onCancel}>
            {t.calendar.cancel}
          </button>
          <button className="booking-dialog__button booking-dialog__button--confirm" onClick={onConfirm}>
            {t.calendar.book}
          </button>
        </div>
      </div>
    </div>
  );
}
