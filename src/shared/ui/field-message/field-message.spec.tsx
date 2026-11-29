import { describe, expect, h, it, render } from '@stencil/vitest';
import { InfoIcon } from '../info-icon/info-icon';
import { FieldMessage } from './field-message';

describe('FieldMessage', () => {
  it('renders a hint with an icon', async () => {
    const { root } = await render(
      <div>
        <FieldMessage tone="hint" message="Upload your photo." />
      </div>,
    );
    const message = root.querySelector('.field-message');

    expect(message?.classList.contains('field-message--error')).toBe(false);
    expect(message?.querySelector('.field-message__text')?.textContent).toBe('Upload your photo.');
    expect(message?.querySelector('svg.field-message__icon')).not.toBeNull();
  });

  it('renders the error tone', async () => {
    const { root } = await render(
      <div>
        <FieldMessage tone="error" message="Required." />
      </div>,
    );

    expect(root.querySelector('.field-message')?.classList.contains('field-message--error')).toBe(true);
  });
});

describe('InfoIcon', () => {
  it('is decorative and inherits the text colour', async () => {
    const { root } = await render(
      <div>
        <InfoIcon class="icon" />
      </div>,
    );
    const svg = root.querySelector('svg');

    expect(svg?.getAttribute('aria-hidden')).toBe('true');
    expect(svg?.getAttribute('class')).toBe('icon');
    expect(svg?.innerHTML).toContain('currentColor');
  });
});
