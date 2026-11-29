import { AVATAR_ACCEPTED_TYPES, AVATAR_MAX_BYTES } from '../../../shared/config';
import { isBlank, isEmail, isGithubUsername } from '../../../shared/lib/validation';
import type { AttendeeDraft, AttendeeErrors, AttendeeField } from './types';

export const ATTENDEE_MESSAGES = {
  avatarRequired: 'Please upload your photo.',
  avatarType: 'Unsupported file type. Please upload a JPG or PNG photo.',
  avatarSize: 'File too large. Please upload a photo under 500KB.',
  fullNameRequired: 'Please enter your full name.',
  emailRequired: 'Please enter your email address.',
  emailInvalid: 'Please enter a valid email address.',
  githubRequired: 'Please enter your GitHub username.',
  githubInvalid: 'Please enter a valid GitHub username.',
} as const;

const isAcceptedType = (type: string): boolean => (AVATAR_ACCEPTED_TYPES as readonly string[]).includes(type);

export const validateAvatarFile = (file: Pick<File, 'type' | 'size'> | null): string | undefined => {
  if (!file) return ATTENDEE_MESSAGES.avatarRequired;
  if (!isAcceptedType(file.type)) return ATTENDEE_MESSAGES.avatarType;
  if (file.size > AVATAR_MAX_BYTES) return ATTENDEE_MESSAGES.avatarSize;
  return undefined;
};

export const validateFullName = (value: string): string | undefined =>
  isBlank(value) ? ATTENDEE_MESSAGES.fullNameRequired : undefined;

export const validateEmail = (value: string): string | undefined => {
  if (isBlank(value)) return ATTENDEE_MESSAGES.emailRequired;
  return isEmail(value) ? undefined : ATTENDEE_MESSAGES.emailInvalid;
};

export const validateGithub = (value: string): string | undefined => {
  if (isBlank(value)) return ATTENDEE_MESSAGES.githubRequired;
  return isGithubUsername(value) ? undefined : ATTENDEE_MESSAGES.githubInvalid;
};

const FIELD_VALIDATORS: { [K in AttendeeField]: (value: AttendeeDraft[K]) => string | undefined } = {
  avatar: validateAvatarFile,
  fullName: validateFullName,
  email: validateEmail,
  github: validateGithub,
};

export const ATTENDEE_FIELD_ORDER: readonly AttendeeField[] = ['avatar', 'fullName', 'email', 'github'];

export const validateAttendeeField = <K extends AttendeeField>(field: K, value: AttendeeDraft[K]): string | undefined =>
  FIELD_VALIDATORS[field](value);

export const validateAttendee = (draft: AttendeeDraft): AttendeeErrors =>
  ATTENDEE_FIELD_ORDER.reduce<AttendeeErrors>((errors, field) => {
    const message = validateAttendeeField(field, draft[field]);
    return message ? { ...errors, [field]: message } : errors;
  }, {});

export const hasErrors = (errors: AttendeeErrors): boolean => Object.values(errors).some(Boolean);

export const firstInvalidField = (errors: AttendeeErrors): AttendeeField | undefined =>
  ATTENDEE_FIELD_ORDER.find((field) => errors[field]);
