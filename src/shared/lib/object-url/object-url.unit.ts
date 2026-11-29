import { afterEach, describe, expect, it, vi } from 'vitest';
import { createObjectUrl, revokeObjectUrl } from './object-url';

describe('object-url', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('creates an object URL for a blob', () => {
    const create = vi.spyOn(URL, 'createObjectURL').mockReturnValue('blob:preview');
    const blob = new Blob(['x']);

    expect(createObjectUrl(blob)).toBe('blob:preview');
    expect(create).toHaveBeenCalledWith(blob);
  });

  it('revokes only blob URLs', () => {
    const revoke = vi.spyOn(URL, 'revokeObjectURL').mockImplementation(() => undefined);

    revokeObjectUrl('blob:preview');
    revokeObjectUrl('assets/images/image-avatar.jpg');
    revokeObjectUrl(undefined);

    expect(revoke).toHaveBeenCalledTimes(1);
    expect(revoke).toHaveBeenCalledWith('blob:preview');
  });
});
