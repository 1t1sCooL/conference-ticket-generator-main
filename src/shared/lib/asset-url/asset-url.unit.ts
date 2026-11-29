import { describe, expect, it } from 'vitest';
import { assetUrl } from './asset-url';

describe('assetUrl', () => {
  it('builds a document-relative path so the app works under any base path', () => {
    expect(assetUrl('logo-full.svg')).toBe('assets/images/logo-full.svg');
    expect(assetUrl('logo-full.svg').startsWith('/')).toBe(false);
  });
});
