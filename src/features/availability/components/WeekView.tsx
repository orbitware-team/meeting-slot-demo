import { useState } from 'react';
import { useUser } from '../../users/useUser';
import { useAvailability } from '../hooks/useAvailability';
import { DayColumn } from './DayColumn';
import { TimeGrid } from './TimeGrid';

export function WeekView() {
  const { currentUser } = useUser();
  const [weekOffset, setWeekOffset] = useState(0);
  const { days, slotsByDay, allSlots } = useAvailability(currentUser, weekOffset);

  const weekLabel = formatWeekLabel(days);

  return (
    <div className="week-view">
      <div className="week-view__header">
        <button className="week-nav-btn" onClick={() => setWeekOffset((o) => o - 1)} aria-label="Previous week">
          &larr;
        </button>
        <div className="week-view__title">
          <h2>{weekLabel}</h2>
          <p className="week-view__summary">
            {allSlots.length} available slot{allSlots.length !== 1 ? 's' : ''} this week
          </p>
        </div>
        <button className="week-nav-btn" onClick={() => setWeekOffset((o) => o + 1)} aria-label="Next week">
          &rarr;
        </button>
        {weekOffset !== 0 && (
          <button className="week-nav-btn week-nav-btn--today" onClick={() => setWeekOffset(0)}>
            Today
          </button>
        )}
      </div>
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
              />
            );
          })}
        </div>
      </div>
    </div>
  );
}

function formatWeekLabel(days: Date[]): string {
  if (days.length === 0) return '';
  const first = days[0];
  const last = days[days.length - 1];
  const opts: Intl.DateTimeFormatOptions = { month: 'short', day: 'numeric' };
  const yearOpts: Intl.DateTimeFormatOptions = { ...opts, year: 'numeric' };

  if (first.getMonth() === last.getMonth()) {
    return `${first.toLocaleDateString(undefined, opts)} – ${last.getDate()}, ${last.getFullYear()}`;
  }
  return `${first.toLocaleDateString(undefined, opts)} – ${last.toLocaleDateString(undefined, yearOpts)}`;
}
