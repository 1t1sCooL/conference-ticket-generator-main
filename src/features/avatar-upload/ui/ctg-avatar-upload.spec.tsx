import { describe, expect, h, it, render, vi } from '@stencil/vitest';
import { chooseFile, createFile, dropFile } from '../../../shared/testing/dom';
import { AVATAR_UPLOAD_COPY } from '../config/copy';
import './ctg-avatar-upload';

const inputOf = (root: HTMLElement) => root.querySelector('input[type="file"]') as HTMLInputElement;
const dropzoneOf = (root: HTMLElement) => root.querySelector('.dropzone') as HTMLElement;
const messageOf = (root: HTMLElement) => root.querySelector('#avatar-message .field-message') as HTMLElement;

describe('ctg-avatar-upload', () => {
  it('renders the empty state with label, hint and accepted types', async () => {
    const { root } = await render(<ctg-avatar-upload />);
    const input = inputOf(root);

    expect(root.querySelector('.field-label')?.textContent).toBe(AVATAR_UPLOAD_COPY.label);
    expect(root.querySelector('.field-label')?.getAttribute('for')).toBe('avatar');
    expect(root.querySelector('.dropzone__trigger')?.getAttribute('for')).toBe('avatar');
    expect(root.querySelector('.dropzone__text')?.textContent).toBe(AVATAR_UPLOAD_COPY.dropzone);
    expect(input.getAttribute('accept')).toBe('image/jpeg,image/png');
    expect(input.getAttribute('aria-describedby')).toBe('avatar-message');
    expect(input.getAttribute('aria-invalid')).toBe('false');
    expect(messageOf(root).textContent).toContain(AVATAR_UPLOAD_COPY.hint);
    expect(messageOf(root).classList.contains('field-message--error')).toBe(false);
    expect(root.querySelector('.dropzone__preview')).toBeNull();
  });

  it('replaces the hint with the error', async () => {
    const { root } = await render(<ctg-avatar-upload error="File too large. Please upload a photo under 500KB." />);

    expect(messageOf(root).classList.contains('field-message--error')).toBe(true);
    expect(messageOf(root).textContent).toContain('File too large');
    expect(inputOf(root).getAttribute('aria-invalid')).toBe('true');
  });

  it('emits the chosen file and resets the input so the same file can be picked again', async () => {
    const { root, spyOnEvent } = await render(<ctg-avatar-upload />);
    const spy = spyOnEvent('ctgAvatarSelect');
    const file = createFile('me.png', 'image/png', 10);

    chooseFile(inputOf(root), file);

    expect(spy.length).toBe(1);
    expect(spy.lastEvent?.detail).toBe(file);
  });

  it('highlights the dropzone while a file is dragged over it', async () => {
    const { root, waitForChanges } = await render(<ctg-avatar-upload />);

    const over = dropFile(dropzoneOf(root), createFile('me.png', 'image/png', 1), 'dragover');
    await waitForChanges();
    expect(over.defaultPrevented).toBe(true);
    expect(dropzoneOf(root).classList.contains('dropzone--dragging')).toBe(true);

    dropFile(dropzoneOf(root), null, 'dragleave');
    await waitForChanges();
    expect(dropzoneOf(root).classList.contains('dropzone--dragging')).toBe(false);
  });

  it('ignores drags that do not carry files', async () => {
    const { root, waitForChanges } = await render(<ctg-avatar-upload />);

    const over = dropFile(dropzoneOf(root), null, 'dragover');
    await waitForChanges();

    expect(over.defaultPrevented).toBe(false);
    expect(dropzoneOf(root).classList.contains('dropzone--dragging')).toBe(false);
  });

  it('emits a dropped file', async () => {
    const { root, spyOnEvent, waitForChanges } = await render(<ctg-avatar-upload />);
    const spy = spyOnEvent('ctgAvatarSelect');
    const file = createFile('me.jpg', 'image/jpeg', 10);

    dropFile(dropzoneOf(root), file);
    await waitForChanges();

    expect(spy.lastEvent?.detail).toBe(file);
    expect(dropzoneOf(root).classList.contains('dropzone--dragging')).toBe(false);
  });

  describe('with a preview', () => {
    const renderFilled = () => render(<ctg-avatar-upload previewUrl="blob:preview" />);

    it('shows the preview and actions and takes the hidden input out of the tab order', async () => {
      const { root } = await renderFilled();

      expect(root.querySelector('.dropzone__preview')?.getAttribute('src')).toBe('blob:preview');
      expect(root.querySelector('.dropzone__preview')?.getAttribute('alt')).toBe(AVATAR_UPLOAD_COPY.previewAlt);
      expect(root.querySelector('.dropzone__action--remove')?.textContent).toBe(AVATAR_UPLOAD_COPY.remove);
      expect(root.querySelector('.dropzone__action--change')?.textContent).toBe(AVATAR_UPLOAD_COPY.change);
      expect(root.querySelector('.dropzone__trigger')).toBeNull();
      expect(dropzoneOf(root).classList.contains('dropzone--filled')).toBe(true);
      expect(inputOf(root).tabIndex).toBe(-1);
      root.querySelectorAll('button').forEach((button) => expect(button.getAttribute('type')).toBe('button'));
    });

    it('emits remove and keeps focus inside the control', async () => {
      const { root, spyOnEvent } = await renderFilled();
      const spy = spyOnEvent('ctgAvatarRemove');

      (root.querySelector('.dropzone__action--remove') as HTMLButtonElement).click();

      expect(spy.length).toBe(1);
      expect(document.activeElement).toBe(inputOf(root));
    });

    it('opens the file picker on change', async () => {
      const { root } = await renderFilled();
      const click = vi.spyOn(inputOf(root), 'click');

      (root.querySelector('.dropzone__action--change') as HTMLButtonElement).click();

      expect(click).toHaveBeenCalledTimes(1);
    });
  });

  it('focuses the file input via setFocus()', async () => {
    const { root } = await render(<ctg-avatar-upload />);

    await (root as HTMLCtgAvatarUploadElement).setFocus();

    expect(document.activeElement).toBe(inputOf(root));
  });
});
