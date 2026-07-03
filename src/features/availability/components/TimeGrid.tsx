import type { DemoProfile } from '../../users/user.types';
import { parseTime } from '../../../shared/time/timeUtils';
import { useLocale, formatHourLabel } from '../../../shared/i18n';

interface TimeGridProps {
  user: DemoProfile;
}

export function TimeGrid({ user }: TimeGridProps) {
  const { hours: startH } = parseTime(user.workingHours.start);
  const { hours: endH } = parseTime(user.workingHours.end);
  const { locale } = useLocale();

  const hours: number[] = [];
  for (let h = startH; h <= endH; h++) {
    hours.push(h);
  }

  return (
    <div className="time-grid-labels">
      {hours.map((h) => (
        <div key={h} className="time-label">
          <span>{formatHourLabel(h, locale)}</span>
        </div>
      ))}
    </div>
  );
}
