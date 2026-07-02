# Meeting Slot Demo

A calendar booking app that allows users to input availability and have the system propose valid meeting slots for multiple people without collisions.

## Project Structure

```
src/
  app/
    App.tsx          # Main application component
    routes.tsx       # Route handling
  features/
    availability/
      components/    # Availability UI components
      availability.types.ts
      availabilityEngine.ts      # Pure business logic for slot finding
      availabilityEngine.test.ts
    participants/
      participants.types.ts
    googleCalendar/
      calendarProvider.types.ts
      mockCalendarProvider.ts     # Mock provider for testing
      googleCalendarProvider.todo.ts  # TODO: Real Google Calendar integration
    users/
      UserProvider.tsx            # User context provider
      demoProfiles.ts             # Demo profile data
      user.types.ts               # User type definitions
  shared/
    i18n/
      locale.types.ts             # Locale type definitions
      LocaleProvider.tsx          # Locale context provider
      useLocale.ts                # Hook for accessing locale
      useTranslations.ts          # Hook for accessing translations
      formatters.ts               # Date/time formatters
      messages/
        en-US.ts                  # English translations
        es-MX.ts                  # Spanish (Mexico) translations
      i18n.test.tsx               # i18n tests
    time/
      time.types.ts
      timeUtils.ts                # Time utility functions
      timeUtils.test.ts
```

## Key Design Principles

- **Pure Business Logic**: `availabilityEngine.ts` contains pure business logic not tied to React or Google Calendar
- **Provider Pattern**: Google Calendar integration uses a provider interface for easy mocking and testing
- **Type Safety**: Full TypeScript coverage with Zod validation
- **Testability**: Comprehensive unit tests for business logic
- **Locale Isolation**: Internationalization (i18n) is separated from scheduling logic - locale affects only presentation, never time calculations

## Internationalization (i18n)

The app supports bilingual interface for English (en-US) and Spanish (es-MX).

### Supported Locales

- **en-US**: English (United States)
- **es-MX**: Spanish (Mexico)

### Default Language

Spanish (es-MX) is the default language when no preference is saved. This is intentional for workshop demonstrations to ensure deterministic behavior.

### Language Preference

The selected language is persisted in `localStorage` with the key `meeting-slot-demo-locale`. The preference is automatically restored when the app loads.

### Language Switching

A language selector is available in the availability page header, allowing users to switch between English and Spanish. The entire interface updates immediately, including:

- App title and navigation
- Calendar labels and day names
- Time formatting (AM/PM for English, 24-hour for Spanish)
- User interface controls
- Accessibility labels

### Date/Time Formatting

- **English**: Uses AM/PM format (e.g., "9:00 AM", "2:30 PM")
- **Spanish**: Uses 24-hour format (e.g., "9:00", "14:30")

Locale formatting is handled by `Intl.DateTimeFormat` through centralized formatters in `src/shared/i18n/formatters.ts`.

### Separation of Concerns

The i18n system is intentionally separated from the scheduling engine:

- **Locale affects**: UI labels, date/time presentation, accessibility text
- **Locale does NOT affect**: Time zone calculations, availability engine results, business hours logic, `findAvailableSlots` behavior

This ensures that changing the language never alters scheduling results or time zone handling.

## Getting Started

```bash
npm install
npm run dev
```

## Running Tests

```bash
npm test
```

## Future Work

- Implement Google Calendar SSO integration
- Add calendar availability import
- Build UI components for availability management
- Add participant management features
