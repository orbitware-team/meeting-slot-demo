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
  shared/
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
