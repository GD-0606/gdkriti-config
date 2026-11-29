# @gdkriti/config

Shared ESLint, TypeScript, Prettier and Vitest presets for the GDkriti UI ecosystem.
One config, same rules in every repo.

## Install

```powershell
pnpm add -D @gdkriti/config
```

Then install only the tools you use (they are optional peer dependencies):

```powershell
pnpm add -D eslint@^9 typescript@^5 prettier@^3 vitest@^3
```

## ESLint

Two presets, both type-aware (they read your `tsconfig.json`):

| Export        | For                     | Adds                                         |
| ------------- | ----------------------- | -------------------------------------------- |
| `baseConfig`  | any TypeScript repo     | JS + `typescript-eslint` strict + stylistic  |
| `reactConfig` | `gdkriti-ui`, docs repo | base + React, React Hooks, jsx-a11y (strict) |

```js
// eslint.config.js
import { reactConfig } from '@gdkriti/config/eslint';

export default reactConfig;
```

Both presets enforce **named exports only**. Default exports are allowed in `*.config.*`
files (tools need them) and in `.d.ts` files.

## TypeScript

```jsonc
// tsconfig.json — React component library
{
  "extends": "@gdkriti/config/tsconfig/react-library.json",
  "include": ["src"],
}
```

- `tsconfig/base.json`: strict, `noUncheckedIndexedAccess`, `verbatimModuleSyntax`, bundler resolution
- `tsconfig/react-library.json`: base + DOM libs, `react-jsx`, declaration files

## Prettier

```js
// prettier.config.js
import { prettierConfig } from '@gdkriti/config/prettier';

export default prettierConfig;
```

## Vitest

Uses `jsdom` and v8 coverage, so also install `jsdom` and `@vitest/coverage-v8`.

```ts
// vitest.config.ts
import { defineConfig, mergeConfig } from 'vitest/config';
import { vitestConfig } from '@gdkriti/config/vitest';

export default mergeConfig(
  vitestConfig,
  defineConfig({ test: { setupFiles: ['./src/test/setup.ts'] } }),
);
```

## Developing this repo

```powershell
pnpm install
pnpm check      # typecheck + lint + format check (lints itself with its own preset)
pnpm changeset  # add a changeset to every PR that changes the published package
```

## License

MIT
