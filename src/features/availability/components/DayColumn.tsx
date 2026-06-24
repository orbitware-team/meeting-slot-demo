import type { AvailableSlot } from '../availability.types';
import type { DemoProfile } from '../../users/user.types';
import type { TimeInterval } from '../../../shared/time/time.types';
import type { Locale } from '../../../shared/i18n/locale.types';
import { parseTime, isSameDay } from '../../../shared/time/timeUtils';
import { useTranslations, useLocale, formatDayName, formatMonthName, formatSlotTime } from '../../../shared/i18n';
import { meetsMinimumAdvanceRequirement } from '../../booking/bookingUtils';

interface DayColumnProps {
  date: Date;
  slots: AvailableSlot[];
  user: DemoProfile;
  bookings: TimeInterval[];
  selectedSlot: AvailableSlot | null;
  onSlotSelect: (slot: AvailableSlot) => void;
}

export function DayColumn({ date, slots, user, bookings, selectedSlot, onSlotSelect }: DayColumnProps) {
  const { hours: startH } = parseTime(user.workingHours.start);
  const { hours: endH } = parseTime(user.workingHours.end);
  const totalMinutes = (endH - startH) * 60;
  const t = useTranslations();
  const { locale } = useLocale();

  const isToday = isSameDay(date, new Date());
  const dayBusy = user.busyIntervals.filter((bi) => isSameDay(bi.start, date));
  const dayBookings = bookings.filter((bi) => isSameDay(bi.start, date));

  return (
    <div className={`day-column ${isToday ? 'day-column--today' : ''}`}>
      <div className="day-header">
        <span className="day-name">{formatDayName(date, locale)}</span>
        <span className={`day-date ${isToday ? 'day-date--today' : ''}`}>
          {formatMonthName(date, locale)} {date.getDate()}
        </span>
      </div>
      <div className="day-body">
        {dayBusy.map((bi, i) => (
          <BusyBlock 
            key={`busy-${i}`} 
            interval={bi} 
            startH={startH} 
            totalMinutes={totalMinutes} 
            busyLabel={t.calendar.busy}
          />
        ))}
        {dayBookings.map((bi, i) => (
          <BookingBlock 
            key={`booking-${i}`} 
            interval={bi} 
            startH={startH} 
            totalMinutes={totalMinutes} 
            bookedLabel={t.calendar.booked}
          />
        ))}
        {slots.map((slot, i) => {
          const isValid = meetsMinimumAdvanceRequirement(slot.start);
          const isSelected = selectedSlot !== null && 
            selectedSlot.start.getTime() === slot.start.getTime() &&
            selectedSlot.end.getTime() === slot.end.getTime();
          
          return (
            <SlotBlock 
              key={`slot-${i}`} 
              slot={slot} 
              startH={startH} 
              totalMinutes={totalMinutes} 
              locale={locale}
              isValid={isValid}
              isSelected={isSelected}
              onSelect={() => isValid && onSlotSelect(slot)}
            />
          );
        })}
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

function SlotBlock({ slot, startH, totalMinutes, locale, isValid, isSelected, onSelect }: { 
  slot: AvailableSlot; 
  startH: number; 
  totalMinutes: number; 
  locale: Locale;
  isValid: boolean;
  isSelected: boolean;
  onSelect: () => void;
}) {
  const top = getTopPercent(slot.start, startH, totalMinutes);
  const height = getHeightPercent(slot.start, slot.end, totalMinutes);
  const startTime = formatSlotTime(slot.start, locale);
  const endTime = formatSlotTime(slot.end, locale);

  return (
    <div 
      className={`slot-block ${!isValid ? 'slot-block--disabled' : ''} ${isSelected ? 'slot-block--selected' : ''}`}
      style={{ top: `${top}%`, height: `${height}%` }}
      onClick={onSelect}
      role="button"
      tabIndex={isValid ? 0 : -1}
      aria-label={`${startTime} - ${endTime}`}
      aria-disabled={!isValid}
    >
      <span className="slot-block__time">{startTime} - {endTime}</span>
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
