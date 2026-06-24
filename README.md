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
      demoProfiles.ts             # Demo user profiles
  shared/
    i18n/
      locale.types.ts             # Locale type definitions
      LocaleProvider.tsx          # Locale context provider
      useLocale.ts                # Locale hook
      useTranslations.ts          # Translations hook
      formatters.ts               # Locale-aware formatters
      LanguageSelector.tsx        # Language selector component
      messages/
        en-US.ts                  # English translations
        es-MX.ts                  # Spanish translations
      locale.test.tsx             # i18n tests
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
- **Locale Independence**: The availability engine and time utilities are independent of UI locale

## Internationalization

The app supports bilingual interface with the following locales:

- **en-US**: English (United States)
- **es-MX**: Spanish (Mexico)

### Default Language Behavior

- **Default Locale**: Spanish (es-MX) is used when no preference is saved
- **Locale Persistence**: User's language preference is saved in `localStorage`
- **Automatic Restoration**: The saved locale is restored on page refresh
- **No Browser Detection**: The app does not auto-detect browser language for deterministic workshop behavior

### Locale vs. Business Logic

The internationalization layer is intentionally separated from the core business logic:

- **Presentation Layer**: UI labels, date formatting, and time display are locale-aware
- **Business Logic**: The `availabilityEngine.ts` and time calculations remain locale-independent
- **Time Zones**: User time zones are handled independently of UI locale
- **Date Arithmetic**: All date calculations use UTC/standard JavaScript Date objects

### Date and Time Formatting

- **English (en-US)**: Uses AM/PM format (e.g., "9:30 AM")
- **Spanish (es-MX)**: Uses 24-hour format (e.g., "09:30")
- **Date Labels**: Month and day names are localized using `Intl.DateTimeFormat`
- **Week Labels**: Date ranges are formatted according to locale conventions

### Implementation Details

The i18n system uses a lightweight, custom implementation without external dependencies:

- **Type-Safe Messages**: Translation keys are defined in TypeScript interfaces
- **Dictionary Validation**: Spanish translations are validated against English structure
- **React Context**: Locale state is managed via React Context API
- **Formatters**: Centralized formatting functions use native `Intl.DateTimeFormat`

### Language Selector

A compact language selector is available in the availability page header, allowing users to switch between:
- **ES**: Spanish (Español)
- **EN**: English

The selector is keyboard-accessible and includes proper ARIA labels for screen readers.

## Getting Started

```bash
npm install
npm run dev
```

## Running Tests

```bash
npm test
```

## Running Build

```bash
npm run build
```

## Future Work

- Implement Google Calendar SSO integration
- Add calendar availability import
- Build UI components for availability management
- Add participant management features
