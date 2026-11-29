import { describe, expect, h, it, render } from '@stencil/vitest';
import type { Ticket } from '../model/ticket';
import './ctg-ticket-card';

const TICKET: Ticket = {
  number: '#01609',
  fullName: 'Jonatan Kristof',
  email: 'jonatan@email.com',
  github: '@jonatankristof0101',
  avatarUrl: 'blob:avatar',
};

const text = (root: HTMLElement, selector: string) => root.querySelector(selector)?.textContent?.replace(/\s+/g, ' ').trim();

describe('ctg-ticket-card', () => {
  it('renders the event details', async () => {
    const { root } = await render(<ctg-ticket-card ticket={TICKET} />);

    expect(text(root, '.ticket__title')).toBe('Coding Conf');
    expect(Array.from(root.querySelectorAll('.ticket__meta span'), (span) => span.textContent?.trim())).toEqual([
      'Jan 31, 2025',
      '/',
      'Austin, TX',
    ]);
    expect(root.querySelector('.ticket__separator')?.getAttribute('aria-hidden')).toBe('true');
    expect(root.querySelector('.ticket__mark')?.getAttribute('src')).toBe('assets/images/logo-mark.svg');
    expect(root.querySelector('.ticket__mark')?.getAttribute('alt')).toBe('');
  });

  it('renders the attendee', async () => {
    const { root } = await render(<ctg-ticket-card ticket={TICKET} />);

    expect(root.querySelector('article')?.getAttribute('aria-label')).toBe('Coding Conf ticket for Jonatan Kristof');
    expect(root.querySelector('.ticket__avatar')?.getAttribute('src')).toBe('blob:avatar');
    expect(root.querySelector('.ticket__avatar')?.getAttribute('alt')).toBe('');
    expect(text(root, '.ticket__name')).toBe('Jonatan Kristof');
    expect(text(root, '.ticket__github')).toBe('@jonatankristof0101');
    expect(root.querySelector('.ticket__github-icon')?.getAttribute('alt')).toBe('GitHub:');
  });

  it('announces the ticket number with a visually hidden prefix', async () => {
    const { root } = await render(<ctg-ticket-card ticket={TICKET} />);

    expect(text(root, '.ticket__number')).toBe('Ticket number #01609');
    expect(root.querySelector('.ticket__number .visually-hidden')?.textContent).toBe('Ticket number ');
  });

  it('updates when the ticket changes', async () => {
    const { root, setProps } = await render(<ctg-ticket-card ticket={TICKET} />);

    await setProps({ ticket: { ...TICKET, fullName: 'Ada Lovelace', number: '#00001' } });

    expect(text(root, '.ticket__name')).toBe('Ada Lovelace');
    expect(text(root, '.ticket__number')).toBe('Ticket number #00001');
  });
});
