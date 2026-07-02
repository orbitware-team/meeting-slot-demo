import type { Locale } from './locale.types';

export function formatWeekLabel(days: Date[], locale: Locale): string {
  if (days.length === 0) return '';
  
  const first = days[0];
  const last = days[days.length - 1];
  
  const opts: Intl.DateTimeFormatOptions = { month: 'short', day: 'numeric' };
  const yearOpts: Intl.DateTimeFormatOptions = { ...opts, year: 'numeric' };

  if (first.getMonth() === last.getMonth()) {
    return `${first.toLocaleDateString(locale, opts)} – ${last.getDate()}, ${last.getFullYear()}`;
  }
  
  return `${first.toLocaleDateString(locale, opts)} – ${last.toLocaleDateString(locale, yearOpts)}`;
}

export function formatDayName(date: Date, locale: Locale): string {
  const day = date.toLocaleDateString(locale, { weekday: 'short' });
  return day.charAt(0).toUpperCase() + day.slice(1);
}

export function formatMonthDay(date: Date, locale: Locale): string {
  const month = date.toLocaleDateString(locale, { month: 'short' });
  const day = date.getDate();
  return `${month.charAt(0).toUpperCase() + month.slice(1)} ${day}`;
}

export function formatSlotTime(date: Date, locale: Locale): string {
  if (locale === 'es-MX') {
    const h = date.getHours();
    const m = date.getMinutes();
    return m === 0 ? `${h}:00` : `${h}:${m.toString().padStart(2, '0')}`;
  }
  
  const h = date.getHours();
  const m = date.getMinutes();
  const ampm = h < 12 ? 'AM' : 'PM';
  const hour = h === 0 ? 12 : h > 12 ? h - 12 : h;
  return m === 0 ? `${hour} ${ampm}` : `${hour}:${m.toString().padStart(2, '0')} ${ampm}`;
}
