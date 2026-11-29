import { describe, expect, h, it, render } from '@stencil/vitest';
import type { Ticket } from '../../../entities/ticket';
import '../../../entities/ticket/ui/ctg-ticket-card';
import './ctg-ticket-confirmation';

const TICKET: Ticket = {
  number: '#01609',
  fullName: 'Jonatan Kristof',
  email: 'jonatan@email.com',
  github: '@jonatankristof0101',
  avatarUrl: 'blob:avatar',
};

const text = (element: Element | null | undefined) => element?.textContent?.replace(/\s+/g, ' ').trim();

describe('ctg-ticket-confirmation', () => {
  it('congratulates the attendee by name', async () => {
    const { root } = await render(<ctg-ticket-confirmation ticket={TICKET} />);
    const heading = root.querySelector('h1');

    expect(text(heading)).toBe('Congrats, Jonatan Kristof! Your ticket is ready.');
    expect(text(heading?.querySelector('.page-intro__gradient'))).toBe('Jonatan Kristof');
    expect(root.querySelector('section')?.getAttribute('aria-labelledby')).toBe(heading?.id);
  });

  it('mentions the email the ticket was sent to', async () => {
    const { root } = await render(<ctg-ticket-confirmation ticket={TICKET} />);

    expect(text(root.querySelector('.confirmation__text'))).toBe(
      "We've emailed your ticket to jonatan@email.com and will send updates in the run up to the event.",
    );
    expect(text(root.querySelector('.page-intro__accent'))).toBe('jonatan@email.com');
  });

  it('passes the ticket to the card', async () => {
    const { root } = await render(<ctg-ticket-confirmation ticket={TICKET} />);
    const card = root.querySelector('ctg-ticket-card') as HTMLCtgTicketCardElement;

    expect(card.ticket).toEqual(TICKET);
    expect(text(card.querySelector('.ticket__name'))).toBe('Jonatan Kristof');
  });

  it('moves focus to the heading so screen readers announce the result', async () => {
    const { root } = await render(<ctg-ticket-confirmation ticket={TICKET} />);
    const heading = root.querySelector('h1') as HTMLHeadingElement;

    expect(heading.tabIndex).toBe(-1);
    expect(document.activeElement).toBe(heading);
  });
});
