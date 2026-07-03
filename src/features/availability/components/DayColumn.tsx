import type { AvailableSlot } from '../availability.types';
import type { DemoProfile } from '../../users/user.types';
import type { TimeInterval } from '../../../shared/time/time.types';
import { parseTime, isSameDay } from '../../../shared/time/timeUtils';
import { useTranslations, useLocale, formatTime } from '../../../shared/i18n';
import { useBookings } from '../../bookings/hooks/useBookings';
import { meetsMinimumLeadTime } from '../../../shared/time/bookingTimeUtils';
import { BookingConfirmationDialog } from '../../bookings/components';
import { useState } from 'react';

interface DayColumnProps {
  date: Date;
  slots: AvailableSlot[];
  user: DemoProfile;
  availableProfiles: DemoProfile[];
  onBookingCreated?: () => void;
}

export function DayColumn({ date, slots, user, availableProfiles, onBookingCreated }: DayColumnProps) {
  const { hours: startH } = parseTime(user.workingHours.start);
  const { hours: endH } = parseTime(user.workingHours.end);
  const totalMinutes = (endH - startH) * 60;
  const t = useTranslations();
  const { locale } = useLocale();
  const { getBookingsForUser } = useBookings();
  const [selectedSlot, setSelectedSlot] = useState<AvailableSlot | null>(null);

  const isToday = isSameDay(date, new Date());
  const dayBusy = user.busyIntervals.filter((bi) => isSameDay(bi.start, date));
  const dayBookings = getBookingsForUser(user.id).filter((b) => isSameDay(b.start, date));

  // Get localized weekday and month names
  const weekdayNames = Object.values(t.weekdays);
  const monthNames = Object.values(t.months);
  const weekdayName = weekdayNames[date.getDay()];
  const monthName = monthNames[date.getMonth()];

  const handleSlotClick = (slot: AvailableSlot) => {
    if (!meetsMinimumLeadTime(slot.start)) {
      return; // Don't allow selection if lead time requirement not met
    }
    setSelectedSlot(slot);
  };

  const handleBookingConfirm = () => {
    if (selectedSlot) {
      setSelectedSlot(null);
      onBookingCreated?.();
    }
  };

  const handleBookingCancel = () => {
    setSelectedSlot(null);
  };

  return (
    <div className={`day-column ${isToday ? 'day-column--today' : ''}`}>
      <div className="day-header">
        <span className="day-name">{weekdayName}</span>
        <span className={`day-date ${isToday ? 'day-date--today' : ''}`}>
          {monthName} {date.getDate()}
        </span>
      </div>
      <div className="day-body">
        {dayBusy.map((bi, i) => (
          <BusyBlock key={`busy-${i}`} interval={bi} startH={startH} totalMinutes={totalMinutes} label={t.busy} />
        ))}
        {dayBookings.map((booking, i) => (
          <BookedBlock
            key={`booking-${i}`}
            interval={{ start: booking.start, end: booking.end }}
            startH={startH}
            totalMinutes={totalMinutes}
            label={t.booked}
          />
        ))}
        {slots.map((slot, i) => {
          const isValid = meetsMinimumLeadTime(slot.start);
          const isSelected = selectedSlot?.start.getTime() === slot.start.getTime();
          return (
            <SlotBlock
              key={`slot-${i}`}
              slot={slot}
              startH={startH}
              totalMinutes={totalMinutes}
              locale={locale}
              isValid={isValid}
              isSelected={isSelected}
              onClick={() => handleSlotClick(slot)}
            />
          );
        })}
      </div>
      {selectedSlot && (
        <>
          <div className="booking-dialog-backdrop" onClick={handleBookingCancel} />
          <BookingConfirmationDialog
            slot={selectedSlot}
            user={user}
            availableProfiles={availableProfiles}
            onConfirm={handleBookingConfirm}
            onCancel={handleBookingCancel}
          />
        </>
      )}
    </div>
  );
}

function BusyBlock({ interval, startH, totalMinutes, label }: { interval: TimeInterval; startH: number; totalMinutes: number; label: string }) {
  const top = getTopPercent(interval.start, startH, totalMinutes);
  const height = getHeightPercent(interval.start, interval.end, totalMinutes);
  return (
    <div className="busy-block" style={{ top: `${top}%`, height: `${height}%` }}>
      <span className="busy-block__label">{label}</span>
    </div>
  );
}

function BookedBlock({ interval, startH, totalMinutes, label }: { interval: TimeInterval; startH: number; totalMinutes: number; label: string }) {
  const top = getTopPercent(interval.start, startH, totalMinutes);
  const height = getHeightPercent(interval.start, interval.end, totalMinutes);
  return (
    <div className="booked-block" style={{ top: `${top}%`, height: `${height}%` }}>
      <span className="booked-block__label">{label}</span>
    </div>
  );
}

function SlotBlock({
  slot,
  startH,
  totalMinutes,
  locale,
  isValid,
  isSelected,
  onClick,
}: {
  slot: AvailableSlot;
  startH: number;
  totalMinutes: number;
  locale: 'en-US' | 'es-MX';
  isValid: boolean;
  isSelected: boolean;
  onClick: () => void;
}) {
  const top = getTopPercent(slot.start, startH, totalMinutes);
  const height = getHeightPercent(slot.start, slot.end, totalMinutes);
  const startTime = formatTime(slot.start, locale);
  const endTime = formatTime(slot.end, locale);

  return (
    <div
      className={`slot-block ${!isValid ? 'slot-block--disabled' : ''} ${isSelected ? 'slot-block--selected' : ''}`}
      style={{ top: `${top}%`, height: `${height}%` }}
      onClick={isValid ? onClick : undefined}
      role={isValid ? 'button' : undefined}
      tabIndex={isValid ? 0 : undefined}
      aria-label={`${startTime} - ${endTime}`}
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
