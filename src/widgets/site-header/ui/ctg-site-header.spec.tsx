import { describe, expect, h, it, render } from '@stencil/vitest';
import './ctg-site-header';

describe('ctg-site-header', () => {
  it('renders the conference logo as a banner', async () => {
    const { root } = await render(<ctg-site-header />);
    const logo = root.querySelector('header img');

    expect(logo?.getAttribute('src')).toBe('assets/images/logo-full.svg');
    expect(logo?.getAttribute('alt')).toBe('Coding Conf');
    expect(logo?.getAttribute('width')).toBe('209');
    expect(logo?.getAttribute('height')).toBe('30');
  });
});
