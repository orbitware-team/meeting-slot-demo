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
      booking.types.ts            # Booking data model
      BookingProvider.tsx        # Booking state management
      bookingValidation.ts       # Booking validation logic
      bookingValidation.test.ts
      BookingProvider.test.tsx
      components/
        BookingConfirmation.tsx  # Booking confirmation modal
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
      nowUtils.ts                 # Deterministic time for testing
```

## Key Design Principles

- **Pure Business Logic**: `availabilityEngine.ts` contains pure business logic not tied to React or Google Calendar
- **Provider Pattern**: Google Calendar integration uses a provider interface for easy mocking and testing
- **Type Safety**: Full TypeScript coverage with Zod validation
- **Testability**: Comprehensive unit tests for business logic, including deterministic time testing
- **Locale Isolation**: Internationalization (i18n) is separated from scheduling logic - locale affects only presentation, never time calculations
- **Booking Purity**: The `findAvailableSlots` function remains pure; booking logic is handled separately through state management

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

## Booking Functionality

The app includes local booking functionality that allows users to reserve available time slots during a demo session, with full support for multi-participant meetings.

### Features

- **Manual Slot Selection**: Click on any available time slot to book it
- **Automatic Booking**: "Book first available" button automatically reserves the earliest valid slot
- **Multi-Participant Support**: Select up to 4 participants and find common availability
- **Participant Selector**: Interactive UI to select which demo profiles to include in the meeting
- **Minimum Advance Rule**: Bookings must be made at least 1 hour in advance
- **Visual Feedback**: Booked slots appear distinctly from busy intervals, with participant count indicators
- **Session-Only Storage**: Bookings are stored in memory and reset when the page is refreshed
- **Timezone-Aware**: Correctly handles participants across different time zones

### Booking Rules

- **Minimum Advance Time**: A slot must start at least 1 hour from the current time to be bookable
- **Time Zone Aware**: The advance time rule compares actual instants in time, respecting time zones
- **Grid Alignment**: When a slot doesn't meet the minimum advance requirement, the system rounds up to the next valid grid slot, never down
- **Past Slots**: Slots that have already passed are automatically disabled

### Multi-Participant Booking

The booking system fully supports multi-participant meetings:

1. **Participant Selection**: Use the participant selector to choose 1-4 demo profiles
2. **Availability Intersection**: The system calculates slots where ALL selected participants are available
3. **Visual Indicators**: Slots show participant count badges (e.g., "3" for 3-person meetings)
4. **Color Coding**: Darker green shades indicate more participants (harder to coordinate)
5. **Confirmation Details**: The booking confirmation modal shows each participant with their local time

### Data Model

The booking system uses a multi-participant data model:

```typescript
type Booking = {
  id: string;
  participantIds: string[];  // Array of participant IDs
  start: Date;
  end: Date;
  status: "confirmed" | "cancelled";
  source: "local-demo";
};
```

The `participantIds` array can contain multiple participant IDs, enabling group meetings.

### Integration with Availability

Bookings are automatically integrated with the multi-user availability calculation:

1. When a booking is created, it's added to the booking state with all participant IDs
2. The `useMultiUserAvailability` hook calculates availability intersection for selected participants
3. Existing bookings are treated as busy intervals for each participant
4. Booked slots no longer appear as available in the calendar
5. Booked slots are rendered with a distinct visual style (blue) to differentiate from demo busy intervals (red)

### Multi-User Availability Algorithm

The system uses an efficient intersection algorithm:

1. **Individual Calculation**: For each selected user, calculate their available slots considering:
   - Working hours (in their local timezone)
   - Busy intervals from demo data
   - Existing bookings they're part of
2. **Intersection**: Find slots that exist in ALL users' availability
3. **Time Alignment**: Slots must align exactly (same start/end times in UTC)
4. **Participant Assignment**: Common slots include all selected participant IDs

### Reset Functionality

A "Reset All Bookings" button appears when there are active bookings, allowing users to clear all session bookings and restore the original availability.

### Current Limitations

- **No Google Calendar Write**: Bookings are local only and don't sync with Google Calendar
- **No Backend**: All booking data is stored in memory during the session
- **No Authentication**: No user authentication or SSO integration
- **No Email Invitations**: No email notifications or calendar invites
- **Maximum 4 Participants**: UI limits selection to 4 participants for performance and usability
- **Demo Profiles Only**: Can only book with the predefined demo profiles (Alice, Bob, Carol, Guest)

These limitations are intentional for the demo environment and will be addressed in future iterations.

## Getting Started

```bash
npm install
npm run dev
```

## Running Tests

```bash
npm test
```

## Architecture Highlights

### Multi-User Availability Engine

The `multiUserAvailabilityEngine.ts` module provides pure business logic for calculating availability across multiple users:

- **Pure Functions**: No React dependencies, fully testable
- **Efficient Intersection**: Uses Map-based lookups for O(n) performance
- **Timezone Safe**: All calculations done in UTC, converted for display
- **Extensible**: Easy to add features like buffer times, custom duration, etc.

### Component Structure

```
WeekView (orchestrates multi-user booking)
├── ParticipantSelector (select 1-4 participants)
├── DayColumn (renders slots with participant indicators)
│   └── SlotBlock (individual slot with count badge)
└── BookingConfirmation (shows all participants with timezones)
```

### State Management

- **BookingProvider**: React Context for booking state
- **useMultiUserAvailability**: Hook for calculating multi-user availability
- **useBookings**: Hook for accessing booking operations

## Future Work

- Implement Google Calendar write integration for bookings
- Add backend persistence for bookings
- Add Google Calendar SSO integration
- Add email invitations and calendar invites
- Add user authentication
- Add calendar availability import
- Support for more than 4 participants
- Recurring meeting support
- Build additional availability management UI components
