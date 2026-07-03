import type { AvailableSlot } from '../../availability/availability.types';
import type { DemoProfile } from '../../users/user.types';
import { useTranslations } from '../../../shared/i18n/useTranslations';
import { useLocale } from '../../../shared/i18n/useLocale';
import { formatSlotTime, formatMonthDay, formatDayName } from '../../../shared/i18n/formatters';

interface BookingConfirmationProps {
  slot: AvailableSlot;
  user: DemoProfile;
  selectedUsers?: DemoProfile[];
  onConfirm: () => void;
  onCancel: () => void;
}

export function BookingConfirmation({ slot, user, selectedUsers, onConfirm, onCancel }: BookingConfirmationProps) {
  const t = useTranslations();
  const { locale } = useLocale();
  
  const durationMinutes = Math.round((slot.end.getTime() - slot.start.getTime()) / (1000 * 60));
  const durationText = `${durationMinutes} min`;
  
  // Use selectedUsers if provided, otherwise fall back to single user
  const participants = selectedUsers && selectedUsers.length > 0 ? selectedUsers : [user];
  const isMultiUser = participants.length > 1;
  
  return (
    <div className="booking-confirmation">
      <div className="booking-confirmation__content">
        <h3 className="booking-confirmation__title">{t.booking.confirmBooking}</h3>
        
        <div className="booking-confirmation__details">
          <div className="booking-confirmation__detail">
            <span className="booking-confirmation__label">{formatDayName(slot.start, locale)}</span>
            <span className="booking-confirmation__value">{formatMonthDay(slot.start, locale)}</span>
          </div>
          
          <div className="booking-confirmation__detail">
            <span className="booking-confirmation__label">{t.booking.selectedSlot}</span>
            <span className="booking-confirmation__value">
              {formatSlotTime(slot.start, locale)} - {formatSlotTime(slot.end, locale)}
            </span>
          </div>
          
          <div className="booking-confirmation__detail">
            <span className="booking-confirmation__label">{t.booking.duration}</span>
            <span className="booking-confirmation__value">{durationText}</span>
          </div>

          {isMultiUser && (
            <div className="booking-confirmation__detail booking-confirmation__detail--participants">
              <span className="booking-confirmation__label">{t.participants.participants}</span>
              <div className="booking-confirmation__participants">
                {participants.map((participant) => (
                  <div key={participant.id} className="booking-confirmation__participant">
                    <span className="booking-confirmation__participant-avatar">{participant.avatar}</span>
                    <div className="booking-confirmation__participant-info">
                      <span className="booking-confirmation__participant-name">{participant.name}</span>
                      <span className="booking-confirmation__participant-time">
                        {formatSlotTime(slot.start, locale)} - {formatSlotTime(slot.end, locale)} ({participant.timezone})
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {!isMultiUser && (
            <>
              <div className="booking-confirmation__detail">
                <span className="booking-confirmation__label">{t.userSelector.viewingAs}</span>
                <span className="booking-confirmation__value">{user.name}</span>
              </div>
              <div className="booking-confirmation__detail">
                <span className="booking-confirmation__label">{t.booking.timezone}</span>
                <span className="booking-confirmation__value">{user.timezone}</span>
              </div>
            </>
          )}
        </div>
        
        <div className="booking-confirmation__actions">
          <button 
            className="booking-confirmation__btn booking-confirmation__btn--cancel"
            onClick={onCancel}
            aria-label={t.booking.cancel}
          >
            {t.booking.cancel}
          </button>
          <button 
            className="booking-confirmation__btn booking-confirmation__btn--confirm"
            onClick={onConfirm}
            aria-label={t.booking.confirmBooking}
          >
            {t.booking.confirmBooking}
          </button>
        </div>
      </div>
    </div>
  );
}
