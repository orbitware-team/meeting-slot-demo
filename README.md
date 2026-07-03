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
      hooks/
        useAvailability.ts       # Hook for calculating availability
    bookings/
      booking.types.ts           # Booking data model
      BookingProvider.tsx        # Booking context provider
      bookingContext.ts          # Booking context definition
      hooks/
        useBookings.ts           # Hook for accessing bookings
      components/
        BookingConfirmationDialog.tsx  # Dialog for confirming bookings
        BookEarliestSlotButton.tsx     # Button to auto-book earliest slot
        ClearBookingsButton.tsx        # Button to clear all bookings
        index.ts
      booking.test.tsx           # Booking functionality tests
    participants/
      participants.types.ts
    users/
      UserProvider.tsx            # User context provider
      demoProfiles.ts             # Demo profile data
      useUser.ts                  # User hook
      user.types.ts
      userContext.ts
  shared/
    i18n/
      locale.types.ts             # Locale type definitions
      LocaleProvider.tsx          # Locale context provider
      useLocale.ts                # Locale hook
      useTranslations.ts          # Translations hook
      formatters.ts               # Date/time formatters
      messages/
        en-US.ts                  # English translations
        es-MX.ts                  # Spanish (Mexico) translations
        translation.types.ts      # Translation key types
    time/
      time.types.ts
      timeUtils.ts                # Time utility functions
      timeUtils.test.ts
      bookingTimeUtils.ts         # Booking-specific time utilities
      bookingTimeUtils.test.ts    # Tests for booking time utilities
```

## Key Design Principles

- **Pure Business Logic**: `availabilityEngine.ts` contains pure business logic not tied to React or Google Calendar
- **Provider Pattern**: Google Calendar integration uses a provider interface for easy mocking and testing
- **Type Safety**: Full TypeScript coverage with Zod validation
- **Testability**: Comprehensive unit tests for business logic
- **Locale Independence**: The availability engine and time utilities are intentionally independent of UI locale. Locale only affects presentation, never scheduling logic or time zone calculations.
- **Booking Separation**: Bookings are stored separately from base busy intervals and combined during availability calculation, keeping the core engine pure.

## Booking Functionality

The application includes local/simulated booking functionality for demo purposes.

### Features

- **Manual Slot Selection**: Click on any available slot to book it
- **Auto-Book Earliest Slot**: Button to automatically book the earliest available slot
- **Minimum Lead Time**: All bookings require at least 1 hour of lead time from the current moment
- **Visual Feedback**: Booked slots appear with a distinct visual style (blue) different from demo busy intervals (red)
- **Booking Confirmation**: Dialog shows booking details before confirmation
- **Clear Bookings**: Button to reset all local bookings during the session

### Minimum Lead Time Rule

Never allows booking a slot that starts before `now + 1 hour`. This rule:
- Is enforced at the instant level (timezone-aware)
- Applies to both manual selection and auto-booking
- Is implemented in a testable way using centralized time abstraction
- Uses the user's local timezone for comparison

### Booking Data Model

The booking model is designed to be extensible for future multi-participant meetings:

```typescript
type Booking = {
  id: string;
  participantIds: string[];  // Array for future multi-participant support
  start: Date;
  end: Date;
  status: "confirmed";
  source: "local-demo";
};
```

For the current single-profile version, `participantIds` contains only the active user's ID.

### Session-Only Persistence

- Bookings exist only during the current browser session
- No localStorage or remote persistence for bookings
- Clear all bookings button resets the demo state
- Suitable for workshop/demo scenarios

### Integration with Availability

Bookings are integrated into availability calculation through:
1. `BookingProvider` manages local booking state
2. `useAvailability` hook combines base busy intervals with booking intervals
3. Combined intervals are passed to `findAvailableSlots`
4. Booked slots immediately appear as unavailable in the calendar
5. Clearing bookings restores original availability

This keeps `findAvailableSlots` pure while allowing dynamic booking state.

### No Google Calendar Write Integration

The current booking functionality is local/simulated only. There is no integration with:
- Google Calendar write APIs
- Google SSO
- Backend services
- Remote persistence

This is intentional for the workshop/demo context.

## Internationalization (i18n)

The application supports bilingual UI for English and Spanish (Mexico).

### Supported Locales

- **en-US**: English (United States)
- **es-MX**: Spanish (Mexico)

### Default Language Behavior

- Spanish (es-MX) is the default language when no preference is saved
- The language preference is persisted in localStorage
- The saved preference is restored after page refresh
- The `document.documentElement.lang` attribute is updated when the language changes
- The language is not automatically inferred from the browser — workshop behavior is deterministic

### Language Selector

A compact, accessible language selector is available in the header of both the home page and availability page. It displays:
- **EN** for English
- **ES** for Spanish

The selector is keyboard-accessible and works correctly with the existing dark mode styling.

### Date and Time Formatting

- **English**: Uses AM/PM format (e.g., "2:30 PM")
- **Spanish**: Uses 24-hour format (e.g., "14:30")

Calendar day and date labels react to the selected locale. The locale affects only presentation — it does not modify date arithmetic, business hours semantics, or the results of `findAvailableSlots`.

### Translation Coverage

The following UI elements are translated:
- App title and subtitle
- Navigation labels (View Availability, Back, Weekly Availability)
- User selector labels (Viewing as, Guest)
- Week view controls (Previous week, Next week, Today)
- Calendar labels (Busy, Booked, available slots count)
- Booking UI (confirmation dialog, success/error messages, buttons)
- Weekday and month names
- Language selector labels
- Accessibility labels (aria-labels)

### Type Safety

Translation dictionaries are type-safe:
- English defines the canonical structure of translation keys
- Spanish is validated against the English key structure
- TypeScript will fail during validation if keys are missing in Spanish
- Dynamic messages use translation functions instead of hardcoded interpolations

## Getting Started

```bash
npm install
npm run dev
```

## Running Tests

```bash
npm test
```

## Building for Production

```bash
npm run build
```

## Future Work

- Implement Google Calendar SSO integration
- Add calendar availability import
- Build UI components for availability management
- Add participant management features
- Extend booking to support multi-participant meetings
- Add Google Calendar write integration for bookings
