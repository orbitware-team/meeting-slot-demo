import type { AvailableSlot } from '../availability.types';
import type { DemoProfile } from '../../users/user.types';
import type { TimeInterval } from '../../../shared/time/time.types';
import { parseTime, isSameDay } from '../../../shared/time/timeUtils';
import { useLocale } from '../../../shared/i18n/useLocale';
import { useTranslations } from '../../../shared/i18n/useTranslations';
import { formatDayName, formatMonthDay, formatSlotTime } from '../../../shared/i18n/formatters';
import { isSlotValidForBooking } from '../../bookings/bookingValidation';

interface DayColumnProps {
  date: Date;
  slots: AvailableSlot[];
  user: DemoProfile;
  bookingIntervals?: TimeInterval[];
  selectedSlot?: AvailableSlot | null;
  onSlotSelect?: (slot: AvailableSlot) => void;
}

export function DayColumn({ date, slots, user, bookingIntervals = [], selectedSlot = null, onSlotSelect }: DayColumnProps) {
  const { locale } = useLocale();
  const t = useTranslations();
  const { hours: startH } = parseTime(user.workingHours.start);
  const { hours: endH } = parseTime(user.workingHours.end);
  const totalMinutes = (endH - startH) * 60;

  const isToday = isSameDay(date, new Date());
  const dayBusy = user.busyIntervals.filter((bi) => isSameDay(bi.start, date));
  const dayBookings = bookingIntervals.filter((bi) => isSameDay(bi.start, date));

  return (
    <div className={`day-column ${isToday ? 'day-column--today' : ''}`}>
      <div className="day-header">
        <span className="day-name">{formatDayName(date, locale)}</span>
        <span className={`day-date ${isToday ? 'day-date--today' : ''}`}>
          {formatMonthDay(date, locale)}
        </span>
      </div>
      <div className="day-body">
        {dayBusy.map((bi, i) => (
          <BusyBlock key={`busy-${i}`} interval={bi} startH={startH} totalMinutes={totalMinutes} busyLabel={t.calendar.busy} />
        ))}
        {dayBookings.map((bi, i) => (
          <BookingBlock key={`booking-${i}`} interval={bi} startH={startH} totalMinutes={totalMinutes} bookedLabel={t.booking.booked} />
        ))}
        {slots.map((slot, i) => (
          <SlotBlock 
            key={`slot-${i}`} 
            slot={slot} 
            startH={startH} 
            totalMinutes={totalMinutes} 
            locale={locale}
            isSelected={selectedSlot?.start.getTime() === slot.start.getTime() && selectedSlot?.end.getTime() === slot.end.getTime()}
            isValid={isSlotValidForBooking(slot)}
            onSelect={() => onSlotSelect?.(slot)}
          />
        ))}
      </div>
    </div>
  );
}

function BusyBlock({ interval, startH, totalMinutes, busyLabel }: { interval: TimeInterval; startH: number; totalMinutes: number; busyLabel: string }) {
  const top = getTopPercent(interval.start, startH, totalMinutes);
  const height = getHeightPercent(interval.start, interval.end, totalMinutes);
  return (
    <div className="busy-block" style={{ top: `${top}%`, height: `${height}%` }}>
      <span className="busy-block__label">{busyLabel}</span>
    </div>
  );
}

function BookingBlock({ interval, startH, totalMinutes, bookedLabel }: { interval: TimeInterval; startH: number; totalMinutes: number; bookedLabel: string }) {
  const top = getTopPercent(interval.start, startH, totalMinutes);
  const height = getHeightPercent(interval.start, interval.end, totalMinutes);
  return (
    <div className="booking-block" style={{ top: `${top}%`, height: `${height}%` }}>
      <span className="booking-block__label">{bookedLabel}</span>
    </div>
  );
}

function SlotBlock({ slot, startH, totalMinutes, locale, isSelected, isValid, onSelect }: { 
  slot: AvailableSlot; 
  startH: number; 
  totalMinutes: number; 
  locale: 'en-US' | 'es-MX';
  isSelected: boolean;
  isValid: boolean;
  onSelect: () => void;
}) {
  const top = getTopPercent(slot.start, startH, totalMinutes);
  const height = getHeightPercent(slot.start, slot.end, totalMinutes);
  const startTime = formatSlotTime(slot.start, locale);
  const endTime = formatSlotTime(slot.end, locale);
  const participantCount = slot.participants.length;

  const handleClick = () => {
    if (isValid) {
      onSelect();
    }
  };

  return (
    <div 
      className={`slot-block ${isSelected ? 'slot-block--selected' : ''} ${!isValid ? 'slot-block--disabled' : ''} slot-block--participants-${Math.min(participantCount, 4)}`}
      style={{ top: `${top}%`, height: `${height}%` }}
      onClick={handleClick}
      role="button"
      tabIndex={isValid ? 0 : -1}
      aria-label={`${startTime} - ${endTime}, ${participantCount} participant${participantCount > 1 ? 's' : ''}`}
      aria-disabled={!isValid}
      data-participant-count={participantCount}
    >
      <span className="slot-block__time">{startTime} - {endTime}</span>
      {participantCount > 1 && (
        <span className="slot-block__participant-count">{participantCount}</span>
      )}
    </div>
  );
}

function getTopPercent(date: Date, startH: number, totalMinutes: number): number {
  const minutesSinceStart = (date.getHours() - startH) * 60 + date.getMinutes();
  return (minutesSinceStart / totalMinutes) * 100;
}

function getHeightPercent(start: Date, end: Date, totalMinutes: number): number {
  const durationMinutes = (end.getTime() - start.getTime()) / (1000 * 60);
  return (durationMinutes / totalMinutes) * 100;
}
