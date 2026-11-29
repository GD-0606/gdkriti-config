import type { ViteUserConfig } from 'vitest/config';

/**
 * Shared Vitest settings for GDkriti component repos.
 *
 * - `jsdom` environment for React Testing Library (install `jsdom` in your repo)
 * - v8 coverage (install `@vitest/coverage-v8` in your repo to use `--coverage`)
 * - mocks are reset between tests so tests stay independent
 *
 * Merge it with your own settings using `mergeConfig`:
 *
 * @example
 * // vitest.config.ts
 * import { defineConfig, mergeConfig } from 'vitest/config';
 * import { vitestConfig } from '@gdkriti/config/vitest';
 *
 * export default mergeConfig(
 *   vitestConfig,
 *   defineConfig({ test: { setupFiles: ['./src/test/setup.ts'] } }),
 * );
 */
export const vitestConfig = {
  test: {
    environment: 'jsdom',
    globals: false,
    include: ['src/**/*.{test,spec}.{ts,tsx}'],
    restoreMocks: true,
    clearMocks: true,
    css: true,
    coverage: {
      provider: 'v8',
      reporter: ['text', 'html', 'lcov'],
      include: ['src/**/*.{ts,tsx}'],
      exclude: ['src/**/*.{test,spec,stories}.{ts,tsx}', 'src/**/index.ts'],
    },
  },
} satisfies ViteUserConfig;
