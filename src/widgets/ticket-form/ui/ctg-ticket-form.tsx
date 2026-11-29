import { Component, Event, EventEmitter, State, h } from '@stencil/core';
import { ATTENDEE_FIELD_ORDER, type AttendeeField, type AttendeeTextField } from '../../../entities/attendee';
import { createTicket, type Ticket } from '../../../entities/ticket';
import { createObjectUrl, revokeObjectUrl } from '../../../shared/lib/object-url';
import type { TextFieldChange } from '../../../shared/ui/text-field/ctg-text-field';
import { TEXT_FIELDS, TICKET_FORM_COPY } from '../config/copy';
import {
  changeTextField,
  createInitialFormState,
  removeAvatar,
  selectAvatar,
  submitForm,
  type TicketFormState,
} from '../model/form-state';

interface Focusable {
  setFocus: () => Promise<void>;
}

@Component({
  tag: 'ctg-ticket-form',
  styleUrls: ['../../../shared/ui/page-intro/page-intro.css', 'ctg-ticket-form.css'],
  scoped: true,
})
export class CtgTicketForm {
  private fields = new Map<AttendeeField, Focusable>();
  private isSubmitted = false;

  private registerField = (field: AttendeeField) => (element?: Focusable) => {
    if (element) this.fields.set(field, element);
    else this.fields.delete(field);
  };

  private fieldRefs = Object.fromEntries(
    ATTENDEE_FIELD_ORDER.map((field) => [field, this.registerField(field)]),
  ) as Record<AttendeeField, (element?: Focusable) => void>;

  @State() formState: TicketFormState = createInitialFormState();

  @Event({ eventName: 'ctgTicketGenerate' }) ticketGenerate!: EventEmitter<Ticket>;

  disconnectedCallback() {
    if (!this.isSubmitted) revokeObjectUrl(this.formState.previewUrl);
  }

  private replacePreview = (next: TicketFormState): void => {
    if (this.formState.previewUrl !== next.previewUrl) revokeObjectUrl(this.formState.previewUrl);
    this.formState = next;
  };

  private handleAvatarSelect = (event: CustomEvent<File>): void => {
    this.replacePreview(selectAvatar(this.formState, event.detail, createObjectUrl));
  };

  private handleAvatarRemove = (): void => {
    this.replacePreview(removeAvatar(this.formState));
  };

  private handleValueChange = (event: CustomEvent<TextFieldChange>): void => {
    const { name, value } = event.detail;
    this.formState = changeTextField(this.formState, name as AttendeeTextField, value);
  };

  private handleSubmit = (event: Event): void => {
    event.preventDefault();
    const { state, isValid, focusField } = submitForm(this.formState);
    this.formState = state;

    if (!isValid || !state.previewUrl) {
      if (focusField) void this.fields.get(focusField)?.setFocus();
      return;
    }

    this.isSubmitted = true;
    const { fullName, email, github } = state.draft;
    this.ticketGenerate.emit(createTicket({ fullName, email, github, avatarUrl: state.previewUrl }));
  };

  render() {
    const { draft, errors, previewUrl } = this.formState;

    return (
      <section class="ticket-form" aria-labelledby="ticket-form-title">
        <header class="page-intro">
          <h1 class="page-intro__title" id="ticket-form-title">
            {TICKET_FORM_COPY.title}
          </h1>
          <p class="page-intro__text">{TICKET_FORM_COPY.subtitle}</p>
        </header>
        <form class="ticket-form__form" noValidate onSubmit={this.handleSubmit}>
          <ctg-avatar-upload
            ref={this.fieldRefs.avatar}
            inputId="avatar"
            previewUrl={previewUrl}
            error={errors.avatar}
            onCtgAvatarSelect={this.handleAvatarSelect}
            onCtgAvatarRemove={this.handleAvatarRemove}
          />
          {TEXT_FIELDS.map(({ field, label, type, placeholder, autocomplete, keyboard }) => (
            <ctg-text-field
              key={field}
              ref={this.fieldRefs[field]}
              fieldId={field}
              name={field}
              label={label}
              type={type}
              value={draft[field]}
              placeholder={placeholder}
              autocomplete={autocomplete}
              keyboard={keyboard}
              error={errors[field]}
              onCtgValueChange={this.handleValueChange}
            />
          ))}
          <button class="ticket-form__submit" type="submit">
            {TICKET_FORM_COPY.submit}
          </button>
        </form>
      </section>
    );
  }
}
