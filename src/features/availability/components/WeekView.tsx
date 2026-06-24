import { useState } from 'react';
import { useUser } from '../../users/useUser';
import { useAvailability } from '../hooks/useAvailability';
import { DayColumn } from './DayColumn';
import { TimeGrid } from './TimeGrid';
import { useTranslations, useLocale, formatWeekLabel } from '../../../shared/i18n';

export function WeekView() {
  const { currentUser } = useUser();
  const [weekOffset, setWeekOffset] = useState(0);
  const { days, slotsByDay, allSlots } = useAvailability(currentUser, weekOffset);
  const t = useTranslations();
  const { locale } = useLocale();

  const weekLabel = formatWeekLabel(days, locale);

  return (
    <div className="week-view">
      <div className="week-view__header">
        <button className="week-nav-btn" onClick={() => setWeekOffset((o) => o - 1)} aria-label={t.calendar.previousWeek}>
          &larr;
        </button>
        <div className="week-view__title">
          <h2>{weekLabel}</h2>
          <p className="week-view__summary">
            {allSlots.length} {allSlots.length !== 1 ? t.calendar.availableSlots : t.calendar.availableSlot}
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
