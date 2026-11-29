import { describe, expect, it } from 'vitest';
import { createTicket, formatGithubHandle, formatTicketNumber, generateTicketNumber } from './ticket';

describe('formatTicketNumber', () => {
  it('pads to five digits with a hash', () => {
    expect(formatTicketNumber(0)).toBe('#00000');
    expect(formatTicketNumber(1609)).toBe('#01609');
    expect(formatTicketNumber(99999)).toBe('#99999');
  });

  it('keeps only five digits for out-of-range input', () => {
    expect(formatTicketNumber(123456)).toBe('#23456');
    expect(formatTicketNumber(-42.9)).toBe('#00042');
  });
});

describe('generateTicketNumber', () => {
  it('derives the number from the random source', () => {
    expect(generateTicketNumber(() => 0)).toBe('#00000');
    expect(generateTicketNumber(() => 0.01609)).toBe('#01609');
    expect(generateTicketNumber(() => 0.999999)).toBe('#99999');
  });

  it('uses Math.random by default', () => {
    expect(generateTicketNumber()).toMatch(/^#\d{5}$/);
  });
});

describe('formatGithubHandle', () => {
  it('always renders exactly one @', () => {
    expect(formatGithubHandle('octocat')).toBe('@octocat');
    expect(formatGithubHandle(' @octocat ')).toBe('@octocat');
  });
});

describe('createTicket', () => {
  it('normalises attendee input', () => {
    const ticket = createTicket(
      { fullName: '  Jonatan Kristof ', email: ' jonatan@email.com ', github: 'jonatankristof0101', avatarUrl: 'blob:1' },
      () => 0.01609,
    );

    expect(ticket).toEqual({
      number: '#01609',
      fullName: 'Jonatan Kristof',
      email: 'jonatan@email.com',
      github: '@jonatankristof0101',
      avatarUrl: 'blob:1',
    });
  });
});
