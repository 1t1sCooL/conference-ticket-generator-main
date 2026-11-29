import { PrerenderConfig } from '@stencil/core';

export const config: PrerenderConfig = {
  crawlUrls: false,
  trailingSlash: true,
  canonicalUrl: () => null,
};
