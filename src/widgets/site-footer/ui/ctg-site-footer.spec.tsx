import { describe, expect, h, it, render } from '@stencil/vitest';
import './ctg-site-footer';

describe('ctg-site-footer', () => {
  it('renders the attribution', async () => {
    const { root } = await render(<ctg-site-footer />);

    expect(root.querySelector('footer')?.textContent?.replace(/\s+/g, ' ').trim()).toBe(
      'Challenge by Frontend Mentor. Coded by 1t1sCooL.',
    );
  });

  it('opens both links safely in a new tab', async () => {
    const { root } = await render(<ctg-site-footer />);
    const links = Array.from(root.querySelectorAll('a'));

    expect(links.map((link) => link.getAttribute('href'))).toEqual([
      'https://www.frontendmentor.io?ref=challenge',
      'https://mmalabugin.ru/',
    ]);
    links.forEach((link) => {
      expect(link.getAttribute('target')).toBe('_blank');
      expect(link.getAttribute('rel')).toBe('noopener noreferrer');
    });
  });
});
