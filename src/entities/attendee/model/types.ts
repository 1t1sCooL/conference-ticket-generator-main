export interface AttendeeDraft {
  avatar: File | null;
  fullName: string;
  email: string;
  github: string;
}

export type AttendeeField = keyof AttendeeDraft;

export type AttendeeErrors = Partial<Record<AttendeeField, string>>;

export type AttendeeTextField = Exclude<AttendeeField, 'avatar'>;
