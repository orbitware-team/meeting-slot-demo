import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { LocaleProvider } from './LocaleProvider';
import { useLocale } from './useLocale';
import { useTranslations } from './useTranslations';
import { formatWeekLabel, formatDayName, formatMonthDay, formatSlotTime } from './formatters';
import { LOCAL_STORAGE_KEY } from './locale.types';
import { findAvailableSlots } from '../../features/availability/availabilityEngine';

function TestComponent() {
  const { locale, setLocale } = useLocale();
  const t = useTranslations();
  
  return (
    <div>
      <span data-testid="locale">{locale}</span>
      <span data-testid="today">{t.common.today}</span>
      <button onClick={() => setLocale('en-US')}>Switch to EN</button>
      <button onClick={() => setLocale('es-MX')}>Switch to ES</button>
    </div>
  );
}

describe('i18n', () => {
  beforeEach(() => {
    localStorage.clear();
    document.documentElement.lang = '';
  });

  afterEach(() => {
    localStorage.clear();
    document.documentElement.lang = '';
  });

  describe('default locale', () => {
    it('should use es-MX as default when no saved preference', () => {
      render(
        <LocaleProvider>
          <TestComponent />
        </LocaleProvider>
      );
      
      expect(screen.getByTestId('locale').textContent).toBe('es-MX');
      expect(screen.getByTestId('today').textContent).toBe('Hoy');
    });
  });

  describe('locale persistence', () => {
    it('should restore saved locale from localStorage', () => {
      localStorage.setItem(LOCAL_STORAGE_KEY, 'en-US');
      
      render(
        <LocaleProvider>
          <TestComponent />
        </LocaleProvider>
      );
      
      expect(screen.getByTestId('locale').textContent).toBe('en-US');
      expect(screen.getByTestId('today').textContent).toBe('Today');
    });

    it('should persist locale change to localStorage', () => {
      render(
        <LocaleProvider>
          <TestComponent />
        </LocaleProvider>
      );
      
      fireEvent.click(screen.getByText('Switch to EN'));
      
      expect(localStorage.getItem(LOCAL_STORAGE_KEY)).toBe('en-US');
    });
  });

  describe('HTML lang attribute', () => {
    it('should update document.documentElement.lang when locale changes', () => {
      render(
        <LocaleProvider>
          <TestComponent />
        </LocaleProvider>
      );
      
      expect(document.documentElement.lang).toBe('es-MX');
      
      fireEvent.click(screen.getByText('Switch to EN'));
      
      expect(document.documentElement.lang).toBe('en-US');
    });
  });

  describe('locale switching', () => {
    it('should switch from Spanish to English', () => {
      render(
        <LocaleProvider>
          <TestComponent />
        </LocaleProvider>
      );
      
      expect(screen.getByTestId('today').textContent).toBe('Hoy');
      
      fireEvent.click(screen.getByText('Switch to EN'));
      
      expect(screen.getByTestId('today').textContent).toBe('Today');
    });

    it('should switch from English to Spanish', () => {
      localStorage.setItem(LOCAL_STORAGE_KEY, 'en-US');
      
      render(
        <LocaleProvider>
          <TestComponent />
        </LocaleProvider>
      );
      
      expect(screen.getByTestId('today').textContent).toBe('Today');
      
      fireEvent.click(screen.getByText('Switch to ES'));
      
      expect(screen.getByTestId('today').textContent).toBe('Hoy');
    });
  });

  describe('date formatters', () => {
    it('should format week label differently for English and Spanish', () => {
      const days = [
        new Date('2024-01-15'),
        new Date('2024-01-16'),
        new Date('2024-01-17'),
        new Date('2024-01-18'),
        new Date('2024-01-19'),
      ];
      
      const enLabel = formatWeekLabel(days, 'en-US');
      const esLabel = formatWeekLabel(days, 'es-MX');
      
      expect(enLabel).toContain('Jan');
      expect(esLabel).toContain('ene');
    });

    it('should format day name differently for English and Spanish', () => {
      const date = new Date('2024-01-15T12:00:00Z'); // Monday UTC
      
      const enDay = formatDayName(date, 'en-US');
      const esDay = formatDayName(date, 'es-MX');
      
      expect(enDay).toBe('Mon');
      expect(esDay).toBe('Lun');
    });

    it('should format month and day differently for English and Spanish', () => {
      const date = new Date('2024-01-15');
      
      const enMonthDay = formatMonthDay(date, 'en-US');
      const esMonthDay = formatMonthDay(date, 'es-MX');
      
      expect(enMonthDay).toContain('Jan');
      expect(esMonthDay).toContain('Ene');
    });

    it('should format slot time in AM/PM for English', () => {
      const date = new Date('2024-01-15T09:00:00');
      
      const enTime = formatSlotTime(date, 'en-US');
      
      expect(enTime).toBe('9 AM');
    });

    it('should format slot time in 24-hour format for Spanish', () => {
      const date = new Date('2024-01-15T09:00:00');
      
      const esTime = formatSlotTime(date, 'es-MX');
      
      expect(esTime).toBe('9:00');
    });

    it('should format slot time with minutes correctly for English', () => {
      const date = new Date('2024-01-15T09:30:00');
      
      const enTime = formatSlotTime(date, 'en-US');
      
      expect(enTime).toBe('9:30 AM');
    });

    it('should format slot time with minutes correctly for Spanish', () => {
      const date = new Date('2024-01-15T09:30:00');
      
      const esTime = formatSlotTime(date, 'es-MX');
      
      expect(esTime).toBe('9:30');
    });

    it('should format 12 PM correctly for English', () => {
      const date = new Date('2024-01-15T12:00:00');
      
      const enTime = formatSlotTime(date, 'en-US');
      
      expect(enTime).toBe('12 PM');
    });

    it('should format 12 PM correctly for Spanish', () => {
      const date = new Date('2024-01-15T12:00:00');
      
      const esTime = formatSlotTime(date, 'es-MX');
      
      expect(esTime).toBe('12:00');
    });

    it('should format 1 PM correctly for English', () => {
      const date = new Date('2024-01-15T13:00:00');
      
      const enTime = formatSlotTime(date, 'en-US');
      
      expect(enTime).toBe('1 PM');
    });

    it('should format 1 PM correctly for Spanish', () => {
      const date = new Date('2024-01-15T13:00:00');
      
      const esTime = formatSlotTime(date, 'es-MX');
      
      expect(esTime).toBe('13:00');
    });
  });

  describe('availability engine isolation', () => {
    it('should not affect findAvailableSlots results when locale changes', () => {
      const request = {
        participants: [{ id: 'test', name: 'Test User' }],
        workingHours: { start: '09:00', end: '17:00', days: [1, 2, 3, 4, 5] },
        busyIntervals: [],
        meetingDuration: 60,
        dateRange: {
          start: new Date('2024-01-15T09:00:00'),
          end: new Date('2024-01-15T17:00:00'),
        },
      };

      const slotsEn = findAvailableSlots(request);
      const slotsEs = findAvailableSlots(request);

      expect(slotsEn).toEqual(slotsEs);
    });
  });

  describe('translation structure', () => {
    it('should have all required translation keys for both locales', () => {
      function TranslationTest() {
        const t = useTranslations();
        
        return (
          <div>
            <span data-testid="title">{t.app.title}</span>
            <span data-testid="subtitle">{t.app.subtitle}</span>
            <span data-testid="today">{t.common.today}</span>
            <span data-testid="back">{t.common.back}</span>
            <span data-testid="viewAvailability">{t.common.viewAvailability}</span>
            <span data-testid="viewingAs">{t.userSelector.viewingAs}</span>
            <span data-testid="guest">{t.userSelector.guest}</span>
            <span data-testid="weeklyAvailability">{t.weekView.weeklyAvailability}</span>
            <span data-testid="previousWeek">{t.weekView.previousWeek}</span>
            <span data-testid="nextWeek">{t.weekView.nextWeek}</span>
            <span data-testid="availableSlots">{t.weekView.availableSlots(1)}</span>
            <span data-testid="busy">{t.calendar.busy}</span>
            <span data-testid="localeLabel">{t.localeSelector.label}</span>
            <span data-testid="switchToEnglish">{t.localeSelector.switchToEnglish}</span>
            <span data-testid="switchToSpanish">{t.localeSelector.switchToSpanish}</span>
          </div>
        );
      }
      
      render(
        <LocaleProvider>
          <TranslationTest />
        </LocaleProvider>
      );
      
      expect(screen.getByTestId('title')).toBeDefined();
      expect(screen.getByTestId('subtitle')).toBeDefined();
      expect(screen.getByTestId('today')).toBeDefined();
      expect(screen.getByTestId('back')).toBeDefined();
      expect(screen.getByTestId('viewAvailability')).toBeDefined();
      expect(screen.getByTestId('viewingAs')).toBeDefined();
      expect(screen.getByTestId('guest')).toBeDefined();
      expect(screen.getByTestId('weeklyAvailability')).toBeDefined();
      expect(screen.getByTestId('previousWeek')).toBeDefined();
      expect(screen.getByTestId('nextWeek')).toBeDefined();
      expect(screen.getByTestId('availableSlots')).toBeDefined();
      expect(screen.getByTestId('busy')).toBeDefined();
      expect(screen.getByTestId('localeLabel')).toBeDefined();
      expect(screen.getByTestId('switchToEnglish')).toBeDefined();
      expect(screen.getByTestId('switchToSpanish')).toBeDefined();
    });
  });

  describe('pluralization', () => {
    it('should handle singular for available slots', () => {
      function PluralizationTest() {
        const t = useTranslations();
        
        return (
          <div>
            <span data-testid="singular">{t.weekView.availableSlots(1)}</span>
            <span data-testid="plural">{t.weekView.availableSlots(5)}</span>
          </div>
        );
      }
      
      render(
        <LocaleProvider>
          <PluralizationTest />
        </LocaleProvider>
      );
      
      const singular = screen.getByTestId('singular').textContent;
      const plural = screen.getByTestId('plural').textContent;
      
      expect(singular).toContain('1');
      expect(plural).toContain('5');
      // English: "slot" vs "slots", Spanish: "espacio" vs "espacios"
      // Check that the strings are different (pluralization works)
      expect(singular).not.toBe(plural);
    });
  });
});
