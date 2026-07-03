let currentTimeOverride: Date | null = null;

/**
 * Get the current time
 * In production, this returns new Date()
 * In tests, setCurrentTime() can be used to set a deterministic time
 */
export function getCurrentTime(): Date {
  return currentTimeOverride ? new Date(currentTimeOverride) : new Date();
}

/**
 * Override the current time for testing purposes
 * This allows deterministic testing of time-dependent logic
 */
export function setCurrentTime(date: Date): void {
  currentTimeOverride = new Date(date);
}

/**
 * Clear the time override (return to using real current time)
 */
export function clearTimeOverride(): void {
  currentTimeOverride = null;
}
