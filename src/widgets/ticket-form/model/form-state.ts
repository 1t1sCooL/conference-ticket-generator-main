import {
  firstInvalidField,
  hasErrors,
  validateAttendee,
  validateAttendeeField,
  validateAvatarFile,
  type AttendeeDraft,
  type AttendeeErrors,
  type AttendeeField,
  type AttendeeTextField,
} from '../../../entities/attendee';

export interface TicketFormState {
  draft: AttendeeDraft;
  errors: AttendeeErrors;
  previewUrl?: string;
}

export interface SubmitResult {
  state: TicketFormState;
  isValid: boolean;
  focusField?: AttendeeField;
}

export const createInitialFormState = (): TicketFormState => ({
  draft: { avatar: null, fullName: '', email: '', github: '' },
  errors: {},
});

const withError = (errors: AttendeeErrors, field: AttendeeField, message: string | undefined): AttendeeErrors => {
  const { [field]: _removed, ...rest } = errors;
  return message ? { ...rest, [field]: message } : rest;
};

export const changeTextField = (state: TicketFormState, field: AttendeeTextField, value: string): TicketFormState => {
  const draft = { ...state.draft, [field]: value };
  const errors = state.errors[field] ? withError(state.errors, field, validateAttendeeField(field, value)) : state.errors;
  return { ...state, draft, errors };
};

export const selectAvatar = (
  state: TicketFormState,
  file: File,
  createPreviewUrl: (file: File) => string,
): TicketFormState => {
  const error = validateAvatarFile(file);
  if (error) {
    return { draft: { ...state.draft, avatar: null }, errors: withError(state.errors, 'avatar', error), previewUrl: undefined };
  }
  return {
    draft: { ...state.draft, avatar: file },
    errors: withError(state.errors, 'avatar', undefined),
    previewUrl: createPreviewUrl(file),
  };
};

export const removeAvatar = (state: TicketFormState): TicketFormState => ({
  draft: { ...state.draft, avatar: null },
  errors: withError(state.errors, 'avatar', undefined),
  previewUrl: undefined,
});

const keepRejectedAvatarError = (errors: AttendeeErrors, previous: AttendeeErrors): AttendeeErrors =>
  errors.avatar && previous.avatar ? { ...errors, avatar: previous.avatar } : errors;

export const submitForm = (state: TicketFormState): SubmitResult => {
  const errors = keepRejectedAvatarError(validateAttendee(state.draft), state.errors);
  const isValid = !hasErrors(errors);
  return { state: { ...state, errors }, isValid, focusField: firstInvalidField(errors) };
};
