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
import '../../../entities/ticket/ui/ctg-ticket-card';
import '../../../features/avatar-upload/ui/ctg-avatar-upload';
import '../../../shared/ui/text-field/ctg-text-field';
import '../../../widgets/page-decor/ui/ctg-page-decor';
import '../../../widgets/site-footer/ui/ctg-site-footer';
import '../../../widgets/site-header/ui/ctg-site-header';
import '../../../widgets/ticket-confirmation/ui/ctg-ticket-confirmation';
import '../../../widgets/ticket-form/ui/ctg-ticket-form';
import './ctg-ticket-generator-page';

const text = (element: Element | null | undefined) => element?.textContent?.replace(/\s+/g, ' ').trim();

beforeEach(() => {
  URL.createObjectURL = vi.fn(() => 'blob:avatar');
  URL.revokeObjectURL = vi.fn();
  vi.spyOn(Math, 'random').mockReturnValue(0.01609);
});

afterEach(() => {
  vi.restoreAllMocks();
});

const renderPage = () => render(<ctg-ticket-generator-page />);

describe('ticket generator page (integration)', () => {
  it('renders the page landmarks around the form', async () => {
    const { root } = await renderPage();

    expect(root.querySelector('ctg-page-decor .decor[aria-hidden="true"]')).not.toBeNull();
    expect(root.querySelector('ctg-site-header header img')?.getAttribute('alt')).toBe('Coding Conf');
    expect(root.querySelector('main ctg-ticket-form form')).not.toBeNull();
    expect(root.querySelector('ctg-site-footer footer')).not.toBeNull();
    expect(root.querySelector('ctg-ticket-confirmation')).toBeNull();
  });

  it('guides the user from errors to a generated ticket', async () => {
    const { root, waitForChanges } = await renderPage();

    formControls(root).submit.click();
    await waitForChanges();
    expect(messageOf(root, 'avatar')).toBe(ATTENDEE_MESSAGES.avatarRequired);
    expect(document.activeElement).toBe(formControls(root).avatar);

    uploadPhoto(root, hugePhoto());
    await waitForChanges();
    formControls(root).submit.click();
    await waitForChanges();
    expect(messageOf(root, 'avatar')).toBe(ATTENDEE_MESSAGES.avatarSize);

    uploadPhoto(root);
    fillAttendee(root, { ...VALID_ATTENDEE, email: 'jonatan@' });
    await waitForChanges();
    formControls(root).submit.click();
    await waitForChanges();
    expect(messageOf(root, 'email')).toBe(ATTENDEE_MESSAGES.emailInvalid);
    expect(document.activeElement).toBe(formControls(root).email);
    expect(root.querySelector('ctg-ticket-confirmation')).toBeNull();

    fillAttendee(root, { email: VALID_ATTENDEE.email });
    await waitForChanges();
    formControls(root).submit.click();
    await waitForChanges();
    await waitForChanges();

    expect(root.querySelector('ctg-ticket-form')).toBeNull();
    const confirmation = root.querySelector('main ctg-ticket-confirmation') as HTMLElement;
    expect(text(confirmation.querySelector('h1'))).toBe('Congrats, Jonatan Kristof! Your ticket is ready.');
    expect(text(confirmation.querySelector('.page-intro__accent'))).toBe('jonatan@email.com');
    expect(document.activeElement).toBe(confirmation.querySelector('h1'));

    const card = confirmation.querySelector('ctg-ticket-card') as HTMLElement;
    expect(card.querySelector('.ticket__avatar')?.getAttribute('src')).toBe('blob:avatar');
    expect(text(card.querySelector('.ticket__name'))).toBe('Jonatan Kristof');
    expect(text(card.querySelector('.ticket__github'))).toBe('@jonatankristof0101');
    expect(text(card.querySelector('.ticket__number'))).toBe('Ticket number #01609');
    expect(URL.revokeObjectURL).not.toHaveBeenCalled();
  });
});
