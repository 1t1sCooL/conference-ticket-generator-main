const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const GITHUB_USERNAME_PATTERN = /^[a-z\d](?:[a-z\d]|-(?=[a-z\d])){0,38}$/i;

export const isBlank = (value: string): boolean => value.trim().length === 0;

export const isEmail = (value: string): boolean => EMAIL_PATTERN.test(value.trim());

export const stripAt = (value: string): string => value.trim().replace(/^@/, '');

export const isGithubUsername = (value: string): boolean => GITHUB_USERNAME_PATTERN.test(stripAt(value));
