import { describe, expect, it, vi } from 'vitest';
import { ATTENDEE_MESSAGES } from '../../../entities/attendee';
import { changeTextField, createInitialFormState, removeAvatar, selectAvatar, submitForm } from './form-state';

const KB = 1024;
const photo = (size = 10 * KB, type = 'image/png') => new File([new Uint8Array(size)], 'me.png', { type });
const preview = vi.fn(() => 'blob:preview');

const filledState = () => {
  let state = selectAvatar(createInitialFormState(), photo(), preview);
  state = changeTextField(state, 'fullName', 'Jonatan Kristof');
  state = changeTextField(state, 'email', 'jonatan@email.com');
  return changeTextField(state, 'github', 'jonatankristof0101');
};

describe('createInitialFormState', () => {
  it('starts empty and error-free', () => {
    expect(createInitialFormState()).toEqual({
      draft: { avatar: null, fullName: '', email: '', github: '' },
      errors: {},
    });
  });
});

describe('changeTextField', () => {
  it('does not validate untouched fields while typing', () => {
    const state = changeTextField(createInitialFormState(), 'email', 'no');

    expect(state.draft.email).toBe('no');
    expect(state.errors).toEqual({});
  });

  it('re-validates a field that already shows an error', () => {
    const { state: invalid } = submitForm(createInitialFormState());

    const typing = changeTextField(invalid, 'email', 'jo@');
    expect(typing.errors.email).toBe(ATTENDEE_MESSAGES.emailInvalid);

    const fixed = changeTextField(typing, 'email', 'jo@mail.com');
    expect(fixed.errors.email).toBeUndefined();
    expect(fixed.errors.fullName).toBe(ATTENDEE_MESSAGES.fullNameRequired);
  });
});

describe('selectAvatar', () => {
  it('stores a valid photo with its preview and clears the error', () => {
    const { state: invalid } = submitForm(createInitialFormState());
    const file = photo();

    const state = selectAvatar(invalid, file, preview);

    expect(state.draft.avatar).toBe(file);
    expect(state.previewUrl).toBe('blob:preview');
    expect(state.errors.avatar).toBeUndefined();
  });

  it('rejects a too large photo without creating a preview', () => {
    const createPreview = vi.fn(() => 'blob:x');

    const state = selectAvatar(filledState(), photo(600 * KB), createPreview);

    expect(state.draft.avatar).toBeNull();
    expect(state.previewUrl).toBeUndefined();
    expect(state.errors.avatar).toBe(ATTENDEE_MESSAGES.avatarSize);
    expect(createPreview).not.toHaveBeenCalled();
  });

  it('rejects unsupported types', () => {
    const state = selectAvatar(createInitialFormState(), photo(1, 'image/gif'), preview);
    expect(state.errors.avatar).toBe(ATTENDEE_MESSAGES.avatarType);
  });
});

describe('removeAvatar', () => {
  it('drops the photo, preview and avatar error', () => {
    const state = removeAvatar(filledState());

    expect(state.draft.avatar).toBeNull();
    expect(state.previewUrl).toBeUndefined();
    expect(state.errors.avatar).toBeUndefined();
    expect(state.draft.fullName).toBe('Jonatan Kristof');
  });
});

describe('submitForm', () => {
  it('flags all fields and focuses the first one when empty', () => {
    const result = submitForm(createInitialFormState());

    expect(result.isValid).toBe(false);
    expect(result.focusField).toBe('avatar');
    expect(Object.keys(result.state.errors)).toEqual(['avatar', 'fullName', 'email', 'github']);
  });

  it('passes for a complete draft', () => {
    const result = submitForm(filledState());

    expect(result.isValid).toBe(true);
    expect(result.focusField).toBeUndefined();
    expect(result.state.errors).toEqual({});
  });

  it('keeps the specific reason a photo was rejected', () => {
    const rejected = selectAvatar(createInitialFormState(), photo(600 * KB), preview);

    const result = submitForm(rejected);

    expect(result.state.errors.avatar).toBe(ATTENDEE_MESSAGES.avatarSize);
    expect(result.focusField).toBe('avatar');
  });
});
