import type { Participant } from '../participants/participants.types';
import type { TimeInterval } from '../../shared/time/time.types';

export interface WorkingHours {
  start: string; // HH:mm format
  end: string; // HH:mm format
  days: number[]; // 0-6 (Sunday-Saturday)
}

export interface BufferRule {
  beforeMinutes: number;
  afterMinutes: number;
}

export interface AvailabilityRequest {
  participants: Participant[];
  workingHours: WorkingHours;
  busyIntervals: TimeInterval[];
  meetingDuration: number; // in minutes
  bufferRules?: BufferRule;
  dateRange: {
    start: Date;
    end: Date;
  };
}

export interface AvailableSlot {
  start: Date;
  end: Date;
  participants: string[];
}
