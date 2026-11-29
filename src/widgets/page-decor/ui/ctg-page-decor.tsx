import { Component, h } from '@stencil/core';
import { assetUrl } from '../../../shared/lib/asset-url';

@Component({
  tag: 'ctg-page-decor',
  styleUrl: 'ctg-page-decor.css',
  scoped: true,
})
export class CtgPageDecor {
  render() {
    return (
      <div class="decor" aria-hidden="true">
        <div class="decor__lines" />
        <img class="decor__circle decor__circle--top" src={assetUrl('pattern-circle.svg')} alt="" width="217" height="217" />
        <img class="decor__circle decor__circle--middle" src={assetUrl('pattern-circle.svg')} alt="" width="217" height="217" />
        <img class="decor__squiggle-top" src={assetUrl('pattern-squiggly-line-top.svg')} alt="" width="446" height="208" />
        <picture>
          <source media="(min-width: 64.0625em)" srcSet={assetUrl('pattern-squiggly-line-bottom-desktop.svg')} />
          <img
            class="decor__squiggle-bottom"
            src={assetUrl('pattern-squiggly-line-bottom-mobile-tablet.svg')}
            alt=""
            width="760"
            height="530"
          />
        </picture>
      </div>
    );
  }
}
