import { Component, h } from '@stencil/core';

@Component({
  tag: 'ctg-site-footer',
  styleUrl: 'ctg-site-footer.css',
  scoped: true,
})
export class CtgSiteFooter {
  render() {
    return (
      <footer class="site-footer">
        <p>
          Challenge by{' '}
          <a href="https://www.frontendmentor.io?ref=challenge" target="_blank" rel="noopener noreferrer">
            Frontend Mentor
          </a>
          . Coded by{' '}
          <a href="https://mmalabugin.ru/" target="_blank" rel="noopener noreferrer">
            1t1sCooL
          </a>
          .
        </p>
      </footer>
    );
  }
}
