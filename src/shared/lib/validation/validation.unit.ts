import { describe, expect, it } from 'vitest';
import { isBlank, isEmail, isGithubUsername, stripAt } from './validation';

describe('isBlank', () => {
  it.each(['', '   ', '\t\n'])('treats %j as blank', (value) => {
    expect(isBlank(value)).toBe(true);
  });

  it('treats text as filled', () => {
    expect(isBlank(' a ')).toBe(false);
  });
});

describe('isEmail', () => {
  it.each(['example@email.com', ' jonatan@email.co ', 'a.b+c@sub.domain.org'])('accepts %j', (value) => {
    expect(isEmail(value)).toBe(true);
  });

  it.each(['', 'nope', 'nope@', '@email.com', 'a@b', 'a@b.c', 'a b@c.com', 'a@@b.com'])('rejects %j', (value) => {
    expect(isEmail(value)).toBe(false);
  });
});

describe('stripAt', () => {
  it('removes a single leading @ and trims', () => {
    expect(stripAt('  @user ')).toBe('user');
    expect(stripAt('@@user')).toBe('@user');
    expect(stripAt('user')).toBe('user');
  });
});

describe('isGithubUsername', () => {
  it.each(['jonatankristof0101', '@octo-cat', 'a', 'A1-b2', 'x'.repeat(39)])('accepts %j', (value) => {
    expect(isGithubUsername(value)).toBe(true);
  });

  it.each(['', '@', '-start', 'end-', 'double--dash', 'with space', 'under_score', 'x'.repeat(40)])(
    'rejects %j',
    (value) => {
      expect(isGithubUsername(value)).toBe(false);
    },
  );
});
