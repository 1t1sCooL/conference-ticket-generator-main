import { describe, expect, h, it, render } from '@stencil/vitest';
import './ctg-page-decor';

describe('ctg-page-decor', () => {
  it('is hidden from assistive technology', async () => {
    const { root } = await render(<ctg-page-decor />);

    expect(root.querySelector('.decor')?.getAttribute('aria-hidden')).toBe('true');
    root.querySelectorAll('img').forEach((image) => expect(image.getAttribute('alt')).toBe(''));
  });

  it('renders every decorative pattern', async () => {
    const { root } = await render(<ctg-page-decor />);

    expect(root.querySelector('.decor__lines')).not.toBeNull();
    expect(root.querySelectorAll('.decor__circle')).toHaveLength(2);
    expect(root.querySelector('.decor__squiggle-top')?.getAttribute('src')).toBe(
      'assets/images/pattern-squiggly-line-top.svg',
    );
  });

  it('serves the desktop squiggle from 1025px and the mobile one below', async () => {
    const { root } = await render(<ctg-page-decor />);
    const source = root.querySelector('picture source');

    expect(source?.getAttribute('media')).toBe('(min-width: 64.0625em)');
    expect(source?.getAttribute('srcset')).toBe('assets/images/pattern-squiggly-line-bottom-desktop.svg');
    expect(root.querySelector('picture img')?.getAttribute('src')).toBe(
      'assets/images/pattern-squiggly-line-bottom-mobile-tablet.svg',
    );
  });
});
