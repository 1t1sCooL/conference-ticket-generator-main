import { describe, expect, it } from 'vitest';
import {
  ATTENDEE_FIELD_ORDER,
  ATTENDEE_MESSAGES,
  firstInvalidField,
  hasErrors,
  validateAttendee,
  validateAttendeeField,
  validateAvatarFile,
  validateEmail,
  validateFullName,
  validateGithub,
} from './validate';
import type { AttendeeDraft } from './types';

const KB = 1024;
const file = (type: string, size: number) => ({ type, size });

const validDraft = (): AttendeeDraft => ({
  avatar: new File(['x'], 'me.jpg', { type: 'image/jpeg' }),
  fullName: 'Jonatan Kristof',
  email: 'jonatan@email.com',
  github: '@jonatankristof0101',
});

describe('validateAvatarFile', () => {
  it('requires a file', () => {
    expect(validateAvatarFile(null)).toBe(ATTENDEE_MESSAGES.avatarRequired);
  });

  it('accepts JPG and PNG up to 500KB inclusive', () => {
    expect(validateAvatarFile(file('image/jpeg', 500 * KB))).toBeUndefined();
    expect(validateAvatarFile(file('image/png', 1))).toBeUndefined();
  });

  it('rejects other types before checking size', () => {
    expect(validateAvatarFile(file('image/gif', 10 * 1000 * KB))).toBe(ATTENDEE_MESSAGES.avatarType);
    expect(validateAvatarFile(file('', 1))).toBe(ATTENDEE_MESSAGES.avatarType);
  });

  it('rejects files over 500KB', () => {
    expect(validateAvatarFile(file('image/png', 500 * KB + 1))).toBe(ATTENDEE_MESSAGES.avatarSize);
  });
});

describe('text validators', () => {
  it('validates full name presence', () => {
    expect(validateFullName('  ')).toBe(ATTENDEE_MESSAGES.fullNameRequired);
    expect(validateFullName('Jo')).toBeUndefined();
  });

  it('distinguishes empty and malformed email', () => {
    expect(validateEmail('')).toBe(ATTENDEE_MESSAGES.emailRequired);
    expect(validateEmail('nope@')).toBe(ATTENDEE_MESSAGES.emailInvalid);
    expect(validateEmail('a@b.io')).toBeUndefined();
  });

  it('distinguishes empty and malformed GitHub username', () => {
    expect(validateGithub(' ')).toBe(ATTENDEE_MESSAGES.githubRequired);
    expect(validateGithub('bad name')).toBe(ATTENDEE_MESSAGES.githubInvalid);
    expect(validateGithub('@octocat')).toBeUndefined();
  });
});

describe('validateAttendeeField', () => {
  it('dispatches to the validator of the field', () => {
    expect(validateAttendeeField('avatar', null)).toBe(ATTENDEE_MESSAGES.avatarRequired);
    expect(validateAttendeeField('fullName', '')).toBe(ATTENDEE_MESSAGES.fullNameRequired);
    expect(validateAttendeeField('email', 'x')).toBe(ATTENDEE_MESSAGES.emailInvalid);
    expect(validateAttendeeField('github', '')).toBe(ATTENDEE_MESSAGES.githubRequired);
  });
});

describe('validateAttendee', () => {
  it('returns no errors for a valid draft', () => {
    const errors = validateAttendee(validDraft());

    expect(errors).toEqual({});
    expect(hasErrors(errors)).toBe(false);
    expect(firstInvalidField(errors)).toBeUndefined();
  });

  it('collects every error for an empty draft', () => {
    const errors = validateAttendee({ avatar: null, fullName: '', email: '', github: '' });

    expect(errors).toEqual({
      avatar: ATTENDEE_MESSAGES.avatarRequired,
      fullName: ATTENDEE_MESSAGES.fullNameRequired,
      email: ATTENDEE_MESSAGES.emailRequired,
      github: ATTENDEE_MESSAGES.githubRequired,
    });
    expect(hasErrors(errors)).toBe(true);
  });

  it('reports the first invalid field in visual order', () => {
    expect(ATTENDEE_FIELD_ORDER).toEqual(['avatar', 'fullName', 'email', 'github']);
    expect(firstInvalidField(validateAttendee({ ...validDraft(), email: 'x', github: '' }))).toBe('email');
  });
});
