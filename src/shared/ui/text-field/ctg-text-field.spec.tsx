import { describe, expect, h, it, render } from '@stencil/vitest';
import { typeInto } from '../../testing/dom';
import './ctg-text-field';

const renderField = (props: Record<string, unknown> = {}) =>
  render(
    <ctg-text-field
      fieldId="email"
      name="email"
      label="Email Address"
      type="email"
      placeholder="example@email.com"
      autocomplete="email"
      keyboard="email"
      {...props}
    />,
  );

const inputOf = (root: HTMLElement) => root.querySelector('input') as HTMLInputElement;

describe('ctg-text-field', () => {
  it('links the label, input and message region', async () => {
    const { root } = await renderField();
    const input = inputOf(root);

    expect(root.querySelector('label')?.getAttribute('for')).toBe('email');
    expect(root.querySelector('label')?.textContent).toBe('Email Address');
    expect(input.id).toBe('email');
    expect(input.getAttribute('type')).toBe('email');
    expect(input.getAttribute('placeholder')).toBe('example@email.com');
    expect(input.getAttribute('autocomplete')).toBe('email');
    expect(input.getAttribute('inputmode')).toBe('email');
    expect(input.getAttribute('aria-describedby')).toBe('email-message');
    expect(root.querySelector('#email-message')?.getAttribute('aria-live')).toBe('polite');
  });

  it('is valid and silent without an error', async () => {
    const { root } = await renderField();

    expect(inputOf(root).getAttribute('aria-invalid')).toBe('false');
    expect(inputOf(root).classList.contains('text-field__input--invalid')).toBe(false);
    expect(root.querySelector('.field-message')).toBeNull();
  });

  it('shows an error message and marks the input invalid', async () => {
    const { root, setProps } = await renderField();

    await setProps({ error: 'Please enter a valid email address.' });

    expect(inputOf(root).getAttribute('aria-invalid')).toBe('true');
    expect(inputOf(root).classList.contains('text-field__input--invalid')).toBe(true);
    const message = root.querySelector('#email-message .field-message');
    expect(message?.classList.contains('field-message--error')).toBe(true);
    expect(message?.textContent).toContain('Please enter a valid email address.');
  });

  it('emits the field name and value on input', async () => {
    const { root, spyOnEvent } = await renderField();
    const spy = spyOnEvent('ctgValueChange');
    const input = inputOf(root);

    typeInto(input, 'jo@mail.com');

    expect(spy.length).toBe(1);
    expect(spy.lastEvent?.detail).toEqual({ name: 'email', value: 'jo@mail.com' });
  });

  it('reflects the controlled value', async () => {
    const { root } = await renderField({ value: 'preset@mail.com' });
    expect(inputOf(root).value).toBe('preset@mail.com');
  });

  it('moves focus to the input via setFocus()', async () => {
    const { root } = await renderField();

    await (root as HTMLCtgTextFieldElement).setFocus();

    expect(document.activeElement).toBe(inputOf(root));
  });
});
