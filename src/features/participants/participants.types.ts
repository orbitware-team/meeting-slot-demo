export interface Participant {
  id: string;
  name: string;
  email?: string;
  timezone?: string;
}

export interface ParticipantWithAvailability extends Participant {
  available: boolean;
  busyIntervals?: {
    start: Date;
    end: Date;
  }[];
}
