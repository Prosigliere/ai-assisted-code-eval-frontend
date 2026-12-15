// @ts-check
import { readdirSync } from 'node:fs';
import { join } from 'node:path';
import eslint from '@eslint/js';
import importPlugin from 'eslint-plugin-import';
import eslintPluginPrettierRecommended from 'eslint-plugin-prettier/recommended';
import reactHooks from 'eslint-plugin-react-hooks';
import reactRefresh from 'eslint-plugin-react-refresh';
import jsxA11y from 'eslint-plugin-jsx-a11y';
import globals from 'globals';
import tseslint from 'typescript-eslint';

// Read from disk, so a new feature is covered the moment its folder exists.
const features = readdirSync(join(import.meta.dirname, 'src/features'), {
  withFileTypes: true,
})
  .filter((entry) => entry.isDirectory())
  .map((entry) => entry.name);

const SHARED = ['components', 'lib', 'api', 'mocks'].map((d) => `./src/${d}`);

const PALETTE =
  'red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose|slate|gray|zinc|neutral|stone';
// `bg-red-500`, `from-green-600/50`, `text-[#fff]`
const RAW_COLOR = `-(${PALETTE})-[0-9]{2,3}|-\\[#`;
const RAW_COLOR_MESSAGE =
  'Use a design token from src/styles/globals.css, not a raw color.';

export default tseslint.config(
  {
    // Generated / build output — never lint or auto-fix these.
    ignores: [
      'dist',
      'eslint.config.mjs',
      'src/routeTree.gen.ts',
      'src/api/generated.ts',
      'public/mockServiceWorker.js',
    ],
  },
  eslint.configs.recommended,
  ...tseslint.configs.recommendedTypeChecked,
  jsxA11y.flatConfigs.recommended,
  eslintPluginPrettierRecommended,
  {
    languageOptions: {
      globals: {
        ...globals.browser,
      },
      sourceType: 'module',
      parserOptions: {
        projectService: true,
        tsconfigRootDir: import.meta.dirname,
      },
    },
    plugins: {
      'react-hooks': reactHooks,
      'react-refresh': reactRefresh,
    },
    rules: {
      ...reactHooks.configs.recommended.rules,
      // TanStack route files export `Route` alongside the component.
      'react-refresh/only-export-components': [
        'warn',
        { allowConstantExport: true },
      ],
      // Mirror the backend's rule overrides for consistency.
      '@typescript-eslint/no-explicit-any': 'off',
      '@typescript-eslint/no-floating-promises': 'warn',
      '@typescript-eslint/no-unsafe-argument': 'warn',
      '@typescript-eslint/no-unused-vars': [
        'error',
        { argsIgnorePattern: '^_', varsIgnorePattern: '^_' },
      ],
      'prettier/prettier': ['error', { endOfLine: 'auto' }],
    },
  },
  {
    // Architecture: imports only go down. routes -> features -> shared.
    files: ['src/**/*.{ts,tsx}'],
    plugins: { import: importPlugin },
    settings: {
      'import/resolver': { typescript: { project: './tsconfig.json' } },
    },
    rules: {
      'import/no-restricted-paths': [
        'error',
        {
          basePath: import.meta.dirname,
          zones: [
            ...features.map((name) => ({
              target: `./src/features/${name}`,
              from: './src/features',
              except: [`./${name}`],
              message:
                'A feature cannot import another feature. Compose them in a route, or move the shared part to src/components or src/lib.',
            })),
            {
              target: './src/features',
              from: './src/routes',
              message: 'A feature cannot import a route.',
            },
            {
              target: SHARED,
              from: ['./src/features', './src/routes'],
              message: 'Shared code cannot import features or routes.',
            },
          ],
        },
      ],
    },
  },
  {
    // Design system: screens use its components and tokens, and get data from
    // the generated client.
    files: ['src/**/*.{ts,tsx}'],
    ignores: [
      'src/components/ui/**',
      'src/api/**',
      'src/test/**',
      'src/**/*.test.{ts,tsx}',
      // Picks a color per person, so the palette is the point.
      'src/lib/avatar.ts',
    ],
    rules: {
      'no-restricted-globals': [
        'error',
        {
          name: 'fetch',
          message: 'Use a generated hook from @/api/generated.',
        },
      ],
      'no-restricted-syntax': [
        'error',
        {
          selector:
            'JSXOpeningElement[name.name=/^(button|input|select|textarea)$/]',
          message: 'Use the component from @/components/ui.',
        },
        {
          selector: `Literal[value=/${RAW_COLOR}/]`,
          message: RAW_COLOR_MESSAGE,
        },
        {
          selector: `TemplateElement[value.raw=/${RAW_COLOR}/]`,
          message: RAW_COLOR_MESSAGE,
        },
      ],
    },
  },
  {
    // TanStack Router uses `throw redirect(...)` / `throw notFound()` as
    // control flow — those are not Error objects by design.
    files: ['src/routes/**'],
    rules: {
      '@typescript-eslint/only-throw-error': 'off',
    },
  },
  {
    // Design-system primitives intentionally co-export variants/types
    // alongside their component (shadcn pattern); Fast Refresh is irrelevant.
    // Label/anchor content & control association are wired by consumers
    // (e.g. `Field`), so those a11y checks belong at the call site, not here.
    files: ['src/components/ui/**'],
    rules: {
      'react-refresh/only-export-components': 'off',
      'jsx-a11y/label-has-associated-control': 'off',
      'jsx-a11y/anchor-has-content': 'off',
    },
  },
  {
    // Component gallery / showcase, not shipped UI.
    files: ['src/routes/design.tsx'],
    rules: {
      'jsx-a11y/anchor-has-content': 'off',
    },
  },
  {
    // Test files use Vitest globals and patterns that trigger false positives.
    files: ['src/**/__tests__/**', 'src/test/**', 'e2e/**'],
    rules: {
      '@typescript-eslint/no-floating-promises': 'off',
      '@typescript-eslint/no-unsafe-assignment': 'off',
      '@typescript-eslint/no-unsafe-call': 'off',
      '@typescript-eslint/no-unsafe-member-access': 'off',
      '@typescript-eslint/no-unsafe-argument': 'off',
      '@typescript-eslint/unbound-method': 'off',
      'react-refresh/only-export-components': 'off',
    },
  },
);
