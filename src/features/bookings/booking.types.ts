export type BookingStatus = 'confirmed';

export type BookingSource = 'local-demo';

export interface Booking {
  id: string;
  participantIds: string[];
  start: Date;
  end: Date;
  status: BookingStatus;
  source: BookingSource;
}

export interface BookingCreateInput {
  participantIds: string[];
  start: Date;
  end: Date;
}
