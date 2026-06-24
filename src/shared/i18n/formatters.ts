import type { Locale } from './locale.types';

/**
 * Format week label (e.g., "Jan 1 – Jan 5, 2024")
 */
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

/**
 * Format day name (e.g., "Mon", "Lun")
 */
export function formatDayName(date: Date, locale: Locale): string {
  return date.toLocaleDateString(locale, { weekday: 'short' });
}

/**
 * Format month name (e.g., "Jan", "Ene")
 */
export function formatMonthName(date: Date, locale: Locale): string {
  return date.toLocaleDateString(locale, { month: 'short' });
}

/**
 * Format time for hour labels (e.g., "9 AM", "09:00")
 */
export function formatHour(hour: number, locale: Locale): string {
  if (locale === 'es-MX') {
    // 24-hour format for Spanish
    return `${hour.toString().padStart(2, '0')}:00`;
  }
  
  // AM/PM format for English
  if (hour === 0) return '12 AM';
  if (hour < 12) return `${hour} AM`;
  if (hour === 12) return '12 PM';
  return `${hour - 12} PM`;
}

/**
 * Format time for slot blocks (e.g., "9 AM", "09:00")
 */
export function formatSlotTime(date: Date, locale: Locale): string {
  const h = date.getHours();
  const m = date.getMinutes();
  
  if (locale === 'es-MX') {
    // 24-hour format for Spanish
    return m === 0 ? `${h.toString().padStart(2, '0')}:00` : `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}`;
  }
  
  // AM/PM format for English
  const ampm = h < 12 ? 'AM' : 'PM';
  const hour = h === 0 ? 12 : h > 12 ? h - 12 : h;
  return m === 0 ? `${hour} ${ampm}` : `${hour}:${m.toString().padStart(2, '0')} ${ampm}`;
}
