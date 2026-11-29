import { defineVitestConfig } from '@stencil/vitest/config';
import { stencilVitestPlugin } from '@stencil/vitest/plugin';

export default defineVitestConfig({
  stencilConfig: './stencil.config.ts',
  test: {
    projects: [
      {
        test: {
          name: 'unit',
          include: ['src/**/*.unit.ts'],
          environment: 'node',
        },
      },
      {
        plugins: [stencilVitestPlugin({ css: false })],
        test: {
          name: 'components',
          include: ['src/**/*.spec.tsx'],
          environment: 'stencil',
          environmentOptions: {
            stencil: { domEnvironment: 'happy-dom' },
          },
        },
      },
    ],
  },
});
