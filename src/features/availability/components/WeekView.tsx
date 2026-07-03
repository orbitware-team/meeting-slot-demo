import { useState } from 'react';
import { useUser } from '../../users/useUser';
import { useAvailability } from '../hooks/useAvailability';
import { DayColumn } from './DayColumn';
import { TimeGrid } from './TimeGrid';
import { useTranslations, useLocale, formatWeekLabel, formatMessage } from '../../../shared/i18n';
import { BookEarliestSlotButton, ClearBookingsButton } from '../../bookings/components';

export function WeekView() {
  const { currentUser, demoProfiles, guestProfile } = useUser();
  const [weekOffset, setWeekOffset] = useState(0);
  const { days, slotsByDay, allSlots } = useAvailability(currentUser, weekOffset);
  const t = useTranslations();
  const { locale } = useLocale();
  const [bookingKey, setBookingKey] = useState(0);

  const weekLabel = formatWeekLabel(days[0], days[days.length - 1], locale);
  const slotsMessage = formatMessage(t.availableSlots, { count: allSlots.length });

  const handleBookingCreated = () => {
    // Force re-render to show updated availability
    setBookingKey((prev) => prev + 1);
  };

  const availableProfiles = [...demoProfiles, guestProfile];

  return (
    <div className="week-view" key={bookingKey}>
      <div className="week-view__header">
        <button className="week-nav-btn" onClick={() => setWeekOffset((o) => o - 1)} aria-label={t.previousWeek}>
          &larr;
        </button>
        <div className="week-view__title">
          <h2>{weekLabel}</h2>
          <p className="week-view__summary">
            {slotsMessage}
          </p>
        </div>
        <button className="week-nav-btn" onClick={() => setWeekOffset((o) => o + 1)} aria-label={t.nextWeek}>
          &rarr;
        </button>
        {weekOffset !== 0 && (
          <button className="week-nav-btn week-nav-btn--today" onClick={() => setWeekOffset(0)}>
            {t.today}
          </button>
        )}
      </div>
      <div className="week-view__controls">
        <BookEarliestSlotButton
          slots={allSlots}
          user={currentUser}
          onBookingCreated={handleBookingCreated}
        />
        <ClearBookingsButton />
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
                availableProfiles={availableProfiles}
                onBookingCreated={handleBookingCreated}
              />
            );
          })}
        </div>
      </div>
    </div>
  );
}
