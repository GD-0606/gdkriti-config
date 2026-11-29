import type { Config } from 'prettier';

/**
 * Shared Prettier settings for every GDkriti repo.
 *
 * @example
 * // prettier.config.js
 * import { prettierConfig } from '@gdkriti/config/prettier';
 * export default prettierConfig;
 */
export const prettierConfig: Config = {
  printWidth: 100,
  tabWidth: 2,
  useTabs: false,
  semi: true,
  singleQuote: true,
  jsxSingleQuote: false,
  trailingComma: 'all',
  bracketSpacing: true,
  arrowParens: 'always',
  // Windows dev machine + Linux CI: force LF so diffs stay clean.
  endOfLine: 'lf',
};
