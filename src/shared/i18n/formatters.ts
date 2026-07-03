import type { Locale } from './locale.types';

/**
 * Format a date with locale-aware options
 */
export function formatDate(date: Date, locale: Locale, options: Intl.DateTimeFormatOptions): string {
  return date.toLocaleDateString(locale, options);
}

/**
 * Format a time with locale-aware options
 * English uses AM/PM, Spanish uses 24-hour format
 */
export function formatTime(date: Date, locale: Locale): string {
  if (locale === 'es-MX') {
    // Spanish: 24-hour format
    const h = date.getHours();
    const m = date.getMinutes();
    return m === 0 ? `${h}:00` : `${h}:${m.toString().padStart(2, '0')}`;
  } else {
    // English: AM/PM format
    const h = date.getHours();
    const m = date.getMinutes();
    const ampm = h < 12 ? 'AM' : 'PM';
    const hour = h === 0 ? 12 : h > 12 ? h - 12 : h;
    return m === 0 ? `${hour} ${ampm}` : `${hour}:${m.toString().padStart(2, '0')} ${ampm}`;
  }
}

/**
 * Format an hour label for the time grid
 */
export function formatHourLabel(hour: number, locale: Locale): string {
  if (locale === 'es-MX') {
    // Spanish: 24-hour format
    return `${hour}:00`;
  } else {
    // English: AM/PM format
    if (hour === 0) return '12 AM';
    if (hour < 12) return `${hour} AM`;
    if (hour === 12) return '12 PM';
    return `${hour - 12} PM`;
  }
}

/**
 * Format a week label (e.g., "Jan 15 – 21, 2026")
 */
export function formatWeekLabel(startDate: Date, endDate: Date, locale: Locale): string {
  const opts: Intl.DateTimeFormatOptions = { month: 'short', day: 'numeric' };
  const yearOpts: Intl.DateTimeFormatOptions = { ...opts, year: 'numeric' };

  if (startDate.getMonth() === endDate.getMonth()) {
    return `${formatDate(startDate, locale, opts)} – ${endDate.getDate()}, ${endDate.getFullYear()}`;
  }
  return `${formatDate(startDate, locale, opts)} – ${formatDate(endDate, locale, yearOpts)}`;
}

/**
 * Format a message with pluralization support
 * Simple ICU message format subset: {count} and {plural, one {...} other {...}}
 */
export function formatMessage(template: string, values: Record<string, unknown>): string {
  let result = template;
  
  // Replace simple values like {count}
  for (const [key, value] of Object.entries(values)) {
    const regex = new RegExp(`\\{${key}\\}`, 'g');
    result = result.replace(regex, String(value));
  }
  
  // Handle pluralization: {plural, one {...} other {...}}
  const pluralRegex = /\{plural,\s*one\s*\{([^}]*)\}\s*other\s*\{([^}]*)\}\}/g;
  result = result.replace(pluralRegex, (_, one: string, other: string) => {
    const count = values.count as number;
    return count === 1 ? one : other;
  });
  
  return result;
}
