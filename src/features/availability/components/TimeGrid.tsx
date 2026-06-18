import type { DemoProfile } from '../../users/user.types';
import { parseTime } from '../../../shared/time/timeUtils';

interface TimeGridProps {
  user: DemoProfile;
}

export function TimeGrid({ user }: TimeGridProps) {
  const { hours: startH } = parseTime(user.workingHours.start);
  const { hours: endH } = parseTime(user.workingHours.end);

  const hours: number[] = [];
  for (let h = startH; h <= endH; h++) {
    hours.push(h);
  }

  return (
    <div className="time-grid-labels">
      {hours.map((h) => (
        <div key={h} className="time-label">
          <span>{formatHour(h)}</span>
        </div>
      ))}
    </div>
  );
}

function formatHour(hour: number): string {
  if (hour === 0) return '12 AM';
  if (hour < 12) return `${hour} AM`;
  if (hour === 12) return '12 PM';
  return `${hour - 12} PM`;
}
