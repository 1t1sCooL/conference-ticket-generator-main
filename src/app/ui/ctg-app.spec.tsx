import { describe, expect, h, it, render } from '@stencil/vitest';
import './ctg-app';

describe('ctg-app', () => {
  it('mounts the ticket generator page', async () => {
    const { root } = await render(<ctg-app />);

    expect(root.querySelector('ctg-ticket-generator-page')).not.toBeNull();
  });
});
