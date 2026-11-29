import { stripAt } from '../../../shared/lib/validation';

export interface Ticket {
  number: string;
  fullName: string;
  email: string;
  github: string;
  avatarUrl: string;
}

export interface TicketInput {
  fullName: string;
  email: string;
  github: string;
  avatarUrl: string;
}

const TICKET_NUMBER_DIGITS = 5;
const TICKET_NUMBER_MAX = 10 ** TICKET_NUMBER_DIGITS;

export const formatTicketNumber = (value: number): string =>
  `#${String(Math.trunc(Math.abs(value)) % TICKET_NUMBER_MAX).padStart(TICKET_NUMBER_DIGITS, '0')}`;

export const generateTicketNumber = (random: () => number = Math.random): string =>
  formatTicketNumber(Math.floor(random() * TICKET_NUMBER_MAX));

export const formatGithubHandle = (username: string): string => `@${stripAt(username)}`;

export const createTicket = (input: TicketInput, random?: () => number): Ticket => ({
  number: generateTicketNumber(random),
  fullName: input.fullName.trim(),
  email: input.email.trim(),
  github: formatGithubHandle(input.github),
  avatarUrl: input.avatarUrl,
});
