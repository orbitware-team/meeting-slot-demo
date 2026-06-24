# Meeting Slot Demo

A calendar booking app that allows users to input availability and have the system propose valid meeting slots for multiple people without collisions.

## Multi-Participant Booking

The demo now includes a multi-participant booking feature that allows users to schedule meetings with multiple participants.

### Meeting Booking Features

- **Dedicated Meeting Mode**: Separate "Book Meeting" interface for multi-participant scheduling
- **Participant Selection**: Choose 2-4 participants from available demo profiles
- **Intersection Availability**: Automatically finds time slots that work for ALL selected participants
- **Working Hours Intersection**: Calculates common working hours across all participants
- **Visual Feedback**: Shows participant count and availability status
- **Same Booking Rules**: Applies 1-hour minimum advance booking requirement
- **Multi-Participant Bookings**: Stores all participant IDs in booking records

### How Multi-Participant Booking Works

1. **Select Participants**: Choose 2-4 participants from the available profiles
2. **Automatic Calculation**: The system finds the intersection of:
   - Working hours (latest start, earliest end)
   - Working days (common days only)
   - Busy intervals (combined from all participants)
3. **View Common Slots**: See only time slots that work for everyone
4. **Book Meeting**: Reserve a common slot for all selected participants
5. **Booking Storage**: Creates a single booking with all participant IDs

### Availability Intersection Logic

The multi-participant availability system uses intersection logic:

- **Working Hours**: Takes the most restrictive time range (latest start, earliest end)
- **Working Days**: Only includes days when ALL participants work
- **Busy Intervals**: Combines busy intervals from all participants
- **Result**: Shows only slots where everyone is available

Example:
- Participant A: 9:00-17:00, Mon-Fri
- Participant B: 8:00-16:00, Mon-Thu
- **Intersection**: 9:00-16:00, Mon-Thu

## Local Booking Feature

The demo also includes single-user local booking functionality that allows users to reserve available time slots. This is a simulated booking system for demonstration purposes.

### Booking Features

- **Manual Slot Selection**: Click on any available time slot to book it
- **Automatic Booking**: Use the "Book first available slot" button to automatically reserve the earliest available time
- **Minimum Advance Booking**: All bookings require at least 1 hour advance notice
- **Visual Feedback**: Booked slots appear distinct from pre-existing busy intervals
- **Session-Based**: Bookings are stored locally and persist only during the current session
- **Multi-Participant Ready**: The booking data model is designed to support multiple participants in future versions

### Booking Rules

- **Minimum Advance Notice**: Slots cannot be booked if they start less than 1 hour from the current time
- **Time Zone Aware**: All booking calculations respect the user's configured time zone
- **Visual Distinction**: Booked slots (blue) are visually distinct from demo busy intervals (red) and available slots (green)
- **Slot Validation**: Slots that don't meet the minimum advance requirement appear disabled and cannot be selected

### Booking Data Model

The booking system uses an extensible data model that can evolve to support multi-participant meetings:

```typescript
type Booking = {
  id: string;
  participantIds: string[];  // Array to support multiple participants
  start: string;              // ISO 8601 timestamp
  end: string;                // ISO 8601 timestamp
  status: "confirmed";
  source: "local-demo";       // Indicates this is a local booking
};
```

### Current Limitations

- Bookings exist only during the current browser session (no persistence)
- No Google Calendar write integration
- No backend or authentication
- No email invitations
- Single participant booking only (UI for multi-participant selection not yet implemented)

### Future Enhancements

The booking system is designed to evolve with:
- Multi-participant meeting booking
- Google Calendar write API integration
- Backend persistence
- Email notifications and invitations
- Recurring meeting support

## Project Structure

```
src/
  app/
    App.tsx          # Main application component
    routes.tsx       # Route handling (home, availability, meeting)
  features/
    availability/
      components/    # Availability UI components
        DayColumn.tsx
        TimeGrid.tsx
        UserSelector.tsx
        WeekView.tsx              # Single-user availability view
        ParticipantPicker.tsx     # Multi-participant selection
        MeetingWeekView.tsx       # Multi-participant meeting view
      availability.types.ts
      availabilityEngine.ts      # Pure business logic for slot finding
      availabilityEngine.test.ts
      hooks/
        useAvailability.ts       # React hook for availability calculations
        useAvailability.test.ts  # Tests for availability hook
        useMultiParticipantAvailability.ts  # Multi-participant availability
        useMultiParticipantAvailability.test.ts
    booking/
      booking.types.ts            # Booking type definitions
      bookingContext.ts           # Booking React context
      BookingProvider.tsx         # Booking state management
      useBookings.ts              # React hook for booking operations
      bookingUtils.ts             # Booking utility functions
      bookingUtils.test.ts        # Tests for booking utilities
      BookingProvider.test.tsx    # Tests for booking provider
      components/
        BookingDialog.tsx         # Single-user booking confirmation
        MultiParticipantBookingDialog.tsx  # Multi-participant booking confirmation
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
- Add backend persistence for bookings
- Implement email notifications and invitations
- Add recurring meeting support
- Enhance multi-participant booking with conflict resolution
- Add meeting duration customization
- Implement calendar integration for multi-timezone meetings
