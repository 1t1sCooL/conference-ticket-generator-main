import { Component, h } from '@stencil/core';
import { CONFERENCE } from '../../../shared/config';
import { assetUrl } from '../../../shared/lib/asset-url';

@Component({
  tag: 'ctg-site-header',
  styleUrl: 'ctg-site-header.css',
  scoped: true,
})
export class CtgSiteHeader {
  render() {
    return (
      <header class="site-header">
        <img class="site-header__logo" src={assetUrl('logo-full.svg')} alt={CONFERENCE.name} width="209" height="30" />
      </header>
    );
  }
}
