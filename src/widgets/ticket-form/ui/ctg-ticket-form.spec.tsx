import { afterEach, beforeEach, describe, expect, h, it, render, vi } from '@stencil/vitest';
import { ATTENDEE_MESSAGES } from '../../../entities/attendee';
import {
  VALID_ATTENDEE,
  fillAttendee,
  formControls,
  hugePhoto,
  messageOf,
  uploadPhoto,
} from '../../../shared/testing/ticket-form';
import { typeInto } from '../../../shared/testing/dom';
import { TICKET_FORM_COPY } from '../config/copy';
import '../../../features/avatar-upload/ui/ctg-avatar-upload';
import '../../../shared/ui/text-field/ctg-text-field';
import './ctg-ticket-form';

let urlCounter = 0;
const createSpy = vi.fn(() => `blob:preview-${++urlCounter}`);
const revokeSpy = vi.fn();

beforeEach(() => {
  urlCounter = 0;
  URL.createObjectURL = createSpy;
  URL.revokeObjectURL = revokeSpy;
});

afterEach(() => {
  createSpy.mockClear();
  revokeSpy.mockClear();
});

const renderForm = () => render(<ctg-ticket-form />);

describe('ctg-ticket-form', () => {
  it('renders the intro and an accessible form', async () => {
    const { root } = await renderForm();

    expect(root.querySelector('h1')?.textContent).toBe(TICKET_FORM_COPY.title);
    expect(root.querySelector('.page-intro__text')?.textContent).toBe(TICKET_FORM_COPY.subtitle);
    expect(root.querySelector('section')?.getAttribute('aria-labelledby')).toBe('ticket-form-title');
    expect(root.querySelector('form')?.hasAttribute('novalidate')).toBe(true);
    expect(formControls(root).submit.textContent).toBe(TICKET_FORM_COPY.submit);
    expect(root.querySelectorAll('ctg-text-field')).toHaveLength(3);
  });

  it('shows every error and focuses the avatar when submitted empty', async () => {
    const { root, waitForChanges, spyOnEvent } = await renderForm();
    const generated = spyOnEvent('ctgTicketGenerate');

    formControls(root).submit.click();
    await waitForChanges();

    expect(messageOf(root, 'avatar')).toBe(ATTENDEE_MESSAGES.avatarRequired);
    expect(messageOf(root, 'fullName')).toBe(ATTENDEE_MESSAGES.fullNameRequired);
    expect(messageOf(root, 'email')).toBe(ATTENDEE_MESSAGES.emailRequired);
    expect(messageOf(root, 'github')).toBe(ATTENDEE_MESSAGES.githubRequired);
    expect(document.activeElement).toBe(formControls(root).avatar);
    expect(generated.length).toBe(0);
  });

  it('focuses the first invalid text field', async () => {
    const { root, waitForChanges } = await renderForm();

    uploadPhoto(root);
    fillAttendee(root, { fullName: VALID_ATTENDEE.fullName, email: 'nope@' });
    await waitForChanges();
    formControls(root).submit.click();
    await waitForChanges();

    expect(messageOf(root, 'avatar')).not.toContain('Please');
    expect(messageOf(root, 'email')).toBe(ATTENDEE_MESSAGES.emailInvalid);
    expect(document.activeElement).toBe(formControls(root).email);
  });

  it('clears an error as soon as the field becomes valid', async () => {
    const { root, waitForChanges } = await renderForm();

    formControls(root).submit.click();
    await waitForChanges();
    typeInto(formControls(root).email, 'jo@mail.com');
    await waitForChanges();

    expect(messageOf(root, 'email')).toBe('');
    expect(formControls(root).email.getAttribute('aria-invalid')).toBe('false');
    expect(messageOf(root, 'fullName')).toBe(ATTENDEE_MESSAGES.fullNameRequired);
  });

  it('rejects a photo over 500KB without previewing it', async () => {
    const { root, waitForChanges } = await renderForm();

    uploadPhoto(root, hugePhoto());
    await waitForChanges();

    expect(messageOf(root, 'avatar')).toBe(ATTENDEE_MESSAGES.avatarSize);
    expect(root.querySelector('.dropzone__preview')).toBeNull();
    expect(createSpy).not.toHaveBeenCalled();
  });

  it('previews a valid photo and revokes the old preview when replaced or removed', async () => {
    const { root, waitForChanges } = await renderForm();

    uploadPhoto(root);
    await waitForChanges();
    expect(root.querySelector('.dropzone__preview')?.getAttribute('src')).toBe('blob:preview-1');

    uploadPhoto(root);
    await waitForChanges();
    expect(revokeSpy).toHaveBeenCalledWith('blob:preview-1');
    expect(root.querySelector('.dropzone__preview')?.getAttribute('src')).toBe('blob:preview-2');

    (root.querySelector('.dropzone__action--remove') as HTMLButtonElement).click();
    await waitForChanges();
    expect(revokeSpy).toHaveBeenCalledWith('blob:preview-2');
    expect(root.querySelector('.dropzone__preview')).toBeNull();
  });

  it('emits a normalised ticket for a valid submission and keeps the preview alive', async () => {
    vi.spyOn(Math, 'random').mockReturnValue(0.01609);
    const { root, waitForChanges, spyOnEvent, unmount } = await renderForm();
    const generated = spyOnEvent('ctgTicketGenerate');

    uploadPhoto(root);
    fillAttendee(root, { ...VALID_ATTENDEE, fullName: '  Jonatan Kristof  ', github: 'jonatankristof0101' });
    await waitForChanges();
    formControls(root).submit.click();
    await waitForChanges();

    expect(generated.length).toBe(1);
    expect(generated.lastEvent?.detail).toEqual({
      number: '#01609',
      fullName: 'Jonatan Kristof',
      email: 'jonatan@email.com',
      github: '@jonatankristof0101',
      avatarUrl: 'blob:preview-1',
    });

    unmount();
    expect(revokeSpy).not.toHaveBeenCalled();
    vi.restoreAllMocks();
  });

  it('revokes an unsubmitted preview when removed from the page', async () => {
    const { root, waitForChanges, unmount } = await renderForm();

    uploadPhoto(root);
    await waitForChanges();
    unmount();

    expect(revokeSpy).toHaveBeenCalledWith('blob:preview-1');
  });
});
