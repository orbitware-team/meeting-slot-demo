import type { AvailableSlot } from '../availability.types';
import type { DemoProfile } from '../../users/user.types';
import type { TimeInterval } from '../../../shared/time/time.types';
import { parseTime, isSameDay } from '../../../shared/time/timeUtils';

interface DayColumnProps {
  date: Date;
  slots: AvailableSlot[];
  user: DemoProfile;
}

const WEEKDAY_SHORT = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MONTH_SHORT = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

export function DayColumn({ date, slots, user }: DayColumnProps) {
  const { hours: startH } = parseTime(user.workingHours.start);
  const { hours: endH } = parseTime(user.workingHours.end);
  const totalMinutes = (endH - startH) * 60;

  const isToday = isSameDay(date, new Date());
  const dayBusy = user.busyIntervals.filter((bi) => isSameDay(bi.start, date));

  return (
    <div className={`day-column ${isToday ? 'day-column--today' : ''}`}>
      <div className="day-header">
        <span className="day-name">{WEEKDAY_SHORT[date.getDay()]}</span>
        <span className={`day-date ${isToday ? 'day-date--today' : ''}`}>
          {MONTH_SHORT[date.getMonth()]} {date.getDate()}
        </span>
      </div>
      <div className="day-body">
        {dayBusy.map((bi, i) => (
          <BusyBlock key={`busy-${i}`} interval={bi} startH={startH} totalMinutes={totalMinutes} />
        ))}
        {slots.map((slot, i) => (
          <SlotBlock key={`slot-${i}`} slot={slot} startH={startH} totalMinutes={totalMinutes} />
        ))}
      </div>
    </div>
  );
}

function BusyBlock({ interval, startH, totalMinutes }: { interval: TimeInterval; startH: number; totalMinutes: number }) {
  const top = getTopPercent(interval.start, startH, totalMinutes);
  const height = getHeightPercent(interval.start, interval.end, totalMinutes);
  return (
    <div className="busy-block" style={{ top: `${top}%`, height: `${height}%` }}>
      <span className="busy-block__label">Busy</span>
    </div>
  );
}

function SlotBlock({ slot, startH, totalMinutes }: { slot: AvailableSlot; startH: number; totalMinutes: number }) {
  const top = getTopPercent(slot.start, startH, totalMinutes);
  const height = getHeightPercent(slot.start, slot.end, totalMinutes);
  const startTime = formatSlotTime(slot.start);
  const endTime = formatSlotTime(slot.end);

  return (
    <div className="slot-block" style={{ top: `${top}%`, height: `${height}%` }}>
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

function formatSlotTime(date: Date): string {
  const h = date.getHours();
  const m = date.getMinutes();
  const ampm = h < 12 ? 'AM' : 'PM';
  const hour = h === 0 ? 12 : h > 12 ? h - 12 : h;
  return m === 0 ? `${hour} ${ampm}` : `${hour}:${m.toString().padStart(2, '0')} ${ampm}`;
}
