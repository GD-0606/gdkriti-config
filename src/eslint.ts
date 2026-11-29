import js from '@eslint/js';
import type { Linter } from 'eslint';
import { defineConfig, globalIgnores } from 'eslint/config';
import prettier from 'eslint-config-prettier';
import jsxA11y from 'eslint-plugin-jsx-a11y';
import react from 'eslint-plugin-react';
import reactHooks from 'eslint-plugin-react-hooks';
import globals from 'globals';
import tseslint from 'typescript-eslint';

/** Glob for every TypeScript source file. */
const TS_FILES = ['**/*.{ts,tsx,mts,cts}'];

/** Glob for every plain JavaScript file (config files, scripts). */
const JS_FILES = ['**/*.{js,jsx,mjs,cjs}'];

/**
 * Config files (`eslint.config.js`, `vite.config.ts`, ...) are loaded by tools
 * that require a default export, so they are the only place one is allowed.
 */
const CONFIG_FILES = ['**/*.config.{js,mjs,cjs,ts,mts,cts}'];

/** Fail loudly if a plugin renames one of its configs in a future version. */
function required<T>(config: T | undefined, name: string): T {
  if (config === undefined) {
    throw new Error(`@gdkriti/config: ESLint config "${name}" was not found.`);
  }
  return config;
}

/**
 * Base preset for any GDkriti TypeScript repo (no React).
 *
 * - `@eslint/js` recommended
 * - `typescript-eslint` strict + stylistic, **type-aware** (uses the nearest tsconfig)
 * - named exports only (default exports allowed in `*.config.*` and `.d.ts` files)
 * - root `*.config.ts` files are type-checked even when tsconfig does not include them
 * - `eslint-config-prettier` last, so formatting is left to Prettier
 *
 * @example
 * // eslint.config.js
 * import { baseConfig } from '@gdkriti/config/eslint';
 * export default baseConfig;
 */
export const baseConfig: Linter.Config[] = defineConfig(
  globalIgnores(['**/dist/**', '**/coverage/**', '**/storybook-static/**']),
  js.configs.recommended,
  tseslint.configs.strictTypeChecked,
  tseslint.configs.stylisticTypeChecked,
  {
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'module',
      globals: { ...globals.node },
      parserOptions: {
        projectService: {
          // Root config files (vite.config.ts, vitest.config.ts, ...) usually sit outside
          // tsconfig's `include`; type-check them with a default project instead of failing.
          allowDefaultProject: ['*.config.ts', '*.config.mts', '*.config.cts'],
        },
      },
    },
    linterOptions: {
      reportUnusedDisableDirectives: 'error',
    },
  },
  {
    files: TS_FILES,
    rules: {
      '@typescript-eslint/consistent-type-imports': ['error', { fixStyle: 'inline-type-imports' }],
      '@typescript-eslint/consistent-type-exports': 'error',
      '@typescript-eslint/no-explicit-any': 'error',
    },
  },
  {
    rules: {
      'no-restricted-syntax': [
        'error',
        {
          selector: 'ExportDefaultDeclaration',
          message: 'Use named exports only (GDkriti coding standard).',
        },
      ],
    },
  },
  {
    // `.d.ts` files describe third-party modules, which may use default exports.
    files: [...CONFIG_FILES, '**/*.d.ts'],
    rules: { 'no-restricted-syntax': 'off' },
  },
  {
    // Type-aware rules need a tsconfig; plain JS files usually are not in one.
    files: JS_FILES,
    extends: [tseslint.configs.disableTypeChecked],
  },
  prettier,
);

/**
 * Preset for React + TypeScript repos (`gdkriti-ui`, `gdkriti-docs`).
 *
 * Everything in {@link baseConfig}, plus:
 * - `eslint-plugin-react` recommended + new JSX runtime
 * - `eslint-plugin-react-hooks` recommended
 * - `eslint-plugin-jsx-a11y` **strict** (accessible by default)
 * - browser globals
 *
 * @example
 * // eslint.config.js
 * import { reactConfig } from '@gdkriti/config/eslint';
 * export default reactConfig;
 */
export const reactConfig: Linter.Config[] = defineConfig(
  baseConfig,
  {
    files: ['**/*.{jsx,tsx}'],
    extends: [
      required(react.configs.flat.recommended, 'react/recommended'),
      required(react.configs.flat['jsx-runtime'], 'react/jsx-runtime'),
      reactHooks.configs.flat.recommended,
      jsxA11y.flatConfigs.strict,
    ],
    languageOptions: {
      globals: { ...globals.browser },
    },
    settings: {
      react: { version: 'detect' },
    },
    rules: {
      // Props are typed with TypeScript, so runtime prop-types are not needed.
      'react/prop-types': 'off',
    },
  },
  {
    // Hooks live in `.ts` files too (`useCamelCase.ts`).
    files: ['**/*.{ts,mts,cts}'],
    extends: [reactHooks.configs.flat.recommended],
  },
  // Re-apply so no React rule fights Prettier.
  prettier,
);
