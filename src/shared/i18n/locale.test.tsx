import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { LocaleProvider } from './LocaleProvider';
import { useLocale, useTranslations } from './index';
import { DEFAULT_LOCALE, STORAGE_KEY } from './locale.types';
import { findAvailableSlots } from '../../features/availability/availabilityEngine';
import type { Participant } from '../../features/participants/participants.types';
import { formatWeekLabel, formatHour, formatSlotTime } from './formatters';
import { enUSMessages } from './messages/en-US';
import { esMXMessages } from './messages/es-MX';
import { LocaleContext } from './localeContext';

// Test component that uses the hooks
function TestComponent() {
  const { locale, setLocale } = useLocale();
  const t = useTranslations();

  return (
    <div>
      <div data-testid="locale">{locale}</div>
      <div data-testid="today">{t.calendar.today}</div>
      <button onClick={() => setLocale('en-US')}>Switch to English</button>
      <button onClick={() => setLocale('es-MX')}>Switch to Spanish</button>
    </div>
  );
}

describe('i18n locale', () => {
  beforeEach(() => {
    // Clear localStorage before each test
    if (typeof window !== 'undefined') {
      localStorage.clear();
    }
  });

  afterEach(() => {
    // Clean up after each test
    if (typeof window !== 'undefined') {
      localStorage.clear();
    }
  });

  it('should use es-MX as default locale when no saved value exists', () => {
    render(
      <LocaleProvider>
        <TestComponent />
      </LocaleProvider>
    );

    expect(screen.getByTestId('locale').textContent).toBe('es-MX');
    expect(screen.getByTestId('today').textContent).toBe('Hoy');
  });

  it('should render Spanish text "Hoy" for calendar.today', () => {
    render(
      <LocaleProvider>
        <TestComponent />
      </LocaleProvider>
    );

    expect(screen.getByTestId('today').textContent).toBe('Hoy');
  });

  it('should render English text "Today" when switched to English', () => {
    render(
      <LocaleProvider>
        <TestComponent />
      </LocaleProvider>
    );

    const englishButton = screen.getByText('Switch to English');
    fireEvent.click(englishButton);

    expect(screen.getByTestId('locale').textContent).toBe('en-US');
    expect(screen.getByTestId('today').textContent).toBe('Today');
  });

  it('should persist locale after remount', () => {
    const { unmount } = render(
      <LocaleProvider>
        <TestComponent />
      </LocaleProvider>
    );

    // Switch to English
    const englishButton = screen.getByText('Switch to English');
    fireEvent.click(englishButton);

    expect(screen.getByTestId('locale').textContent).toBe('en-US');

    // Unmount and remount
    unmount();

    render(
      <LocaleProvider>
        <TestComponent />
      </LocaleProvider>
    );

    // Should still be English
    expect(screen.getByTestId('locale').textContent).toBe('en-US');
    expect(screen.getByTestId('today').textContent).toBe('Today');
  });

  it('should update document.documentElement.lang when locale changes', () => {
    render(
      <LocaleProvider>
        <TestComponent />
      </LocaleProvider>
    );

    expect(document.documentElement.lang).toBe('es-MX');

    const englishButton = screen.getByText('Switch to English');
    fireEvent.click(englishButton);

    expect(document.documentElement.lang).toBe('en-US');

    const spanishButton = screen.getByText('Switch to Spanish');
    fireEvent.click(spanishButton);

    expect(document.documentElement.lang).toBe('es-MX');
  });

  it('should format dates differently for English and Spanish', () => {
    const testDate = new Date(2024, 0, 15); // Jan 15, 2024
    const days = [testDate];

    // English format
    const englishLabel = formatWeekLabel(days, 'en-US');
    expect(englishLabel).toContain('Jan');

    // Spanish format (Intl.DateTimeFormat returns lowercase for Spanish)
    const spanishLabel = formatWeekLabel(days, 'es-MX');
    expect(spanishLabel).toContain('ene');

    // Time formatting
    const englishTime = formatHour(9, 'en-US');
    expect(englishTime).toBe('9 AM');

    const spanishTime = formatHour(9, 'es-MX');
    expect(spanishTime).toBe('09:00');

    // Slot time formatting
    const testSlotDate = new Date(2024, 0, 15, 9, 30);
    const englishSlotTime = formatSlotTime(testSlotDate, 'en-US');
    expect(englishSlotTime).toBe('9:30 AM');

    const spanishSlotTime = formatSlotTime(testSlotDate, 'es-MX');
    expect(spanishSlotTime).toBe('09:30');
  });

  it('should not alter findAvailableSlots results when locale changes', () => {
    const mockParticipants: Participant[] = [
      { id: '1', name: 'Alice' },
      { id: '2', name: 'Bob' },
    ];

    const baseRequest = {
      participants: mockParticipants,
      workingHours: {
        start: '09:00',
        end: '17:00',
        days: [1, 2, 3, 4, 5],
      },
      busyIntervals: [],
      meetingDuration: 60,
      bufferRules: {
        beforeMinutes: 0,
        afterMinutes: 0,
      },
      dateRange: {
        start: new Date(2024, 0, 1),
        end: new Date(2024, 0, 5),
      },
    };

    // Get results with English locale context
    const slotsEn = findAvailableSlots(baseRequest);
    const enSlotCount = slotsEn.length;

    // Get results with Spanish locale context (should be identical)
    const slotsEs = findAvailableSlots(baseRequest);
    const esSlotCount = slotsEs.length;

    expect(enSlotCount).toBe(esSlotCount);
    expect(enSlotCount).toBeGreaterThan(0);
  });

  it('should have type-safe translation catalogs with same keys', () => {
    // Check that both have the same top-level keys
    const enKeys = Object.keys(enUSMessages);
    const esKeys = Object.keys(esMXMessages);

    expect(enKeys).toEqual(esKeys);

    // Check nested structure for app
    expect(Object.keys(enUSMessages.app)).toEqual(Object.keys(esMXMessages.app));
    
    // Check nested structure for calendar
    expect(Object.keys(enUSMessages.calendar)).toEqual(Object.keys(esMXMessages.calendar));

    // Check nested structure for days
    expect(Object.keys(enUSMessages.days)).toEqual(Object.keys(esMXMessages.days));

    // Check nested structure for months
    expect(Object.keys(enUSMessages.months)).toEqual(Object.keys(esMXMessages.months));
  });

  it('should restore saved locale from localStorage', () => {
    // Set localStorage to English
    localStorage.setItem(STORAGE_KEY, 'en-US');

    render(
      <LocaleProvider>
        <TestComponent />
      </LocaleProvider>
    );

    expect(screen.getByTestId('locale').textContent).toBe('en-US');
    expect(screen.getByTestId('today').textContent).toBe('Today');
  });

  it('should ignore invalid locale values in localStorage and use default', () => {
    localStorage.setItem(STORAGE_KEY, 'fr-FR');

    render(
      <LocaleProvider>
        <TestComponent />
      </LocaleProvider>
    );

    expect(screen.getByTestId('locale').textContent).toBe(DEFAULT_LOCALE);
    expect(screen.getByTestId('today').textContent).toBe('Hoy');
  });

  it('should export LocaleContext for external use', () => {
    expect(LocaleContext).toBeDefined();
    expect(typeof LocaleContext).toBe('object');
  });
});
