import type { AttendeeTextField } from '../../../entities/attendee';

export const TICKET_FORM_COPY = {
  title: 'Your Journey to Coding Conf 2025 Starts Here!',
  subtitle: 'Secure your spot at next year’s biggest coding conference.',
  submit: 'Generate My Ticket',
} as const;

export interface TextFieldConfig {
  field: AttendeeTextField;
  label: string;
  type: 'text' | 'email';
  placeholder?: string;
  autocomplete: string;
  keyboard: 'text' | 'email';
}

export const TEXT_FIELDS: readonly TextFieldConfig[] = [
  { field: 'fullName', label: 'Full Name', type: 'text', autocomplete: 'name', keyboard: 'text' },
  {
    field: 'email',
    label: 'Email Address',
    type: 'email',
    placeholder: 'example@email.com',
    autocomplete: 'email',
    keyboard: 'email',
  },
  {
    field: 'github',
    label: 'GitHub Username',
    type: 'text',
    placeholder: '@yourusername',
    autocomplete: 'username',
    keyboard: 'text',
  },
];
