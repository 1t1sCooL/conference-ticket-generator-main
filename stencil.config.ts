import { Config } from '@stencil/core';

// Only the path matters: prerendering needs an absolute URL, and its pathname becomes the output folder inside www/.
const BASE_PATH = process.env.BASE_PATH ?? '/ConferenceTicketGenerator/';
const BASE_URL = new URL(BASE_PATH, 'https://mmalabugin.ru').href;

export const config: Config = {
  namespace: 'ctg',
  srcDir: 'src',
  globalStyle: 'src/app/styles/global.css',
  taskQueue: 'async',
  hashFileNames: true,
  outputTargets: [
    {
      type: 'www',
      baseUrl: BASE_URL,
      serviceWorker: null,
      prerenderConfig: './prerender.config.ts',
      copy: [{ src: 'shared/assets', dest: 'assets' }],
    },
  ],
};
