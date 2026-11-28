// GAP FIX: this repo had zero lint/format tooling at all (confirmed via
// package.json + no config files anywhere) -- added fresh, matching
// Capstone-Backend's own naming (lint/lint:fix/format) and
// eslint-plugin-prettier approach (Prettier runs as an ESLint rule, one
// tool reports both style and correctness issues) for consistency across
// the three repos. Deliberately NOT run as a blocking CI gate yet -- see
// the CI workflow's own comment for why.
import js from '@eslint/js'
import react from 'eslint-plugin-react'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import prettierRecommended from 'eslint-plugin-prettier/recommended'
import globals from 'globals'

export default [
  { ignores: ['dist/**', 'coverage/**', 'test-results/**', 'playwright-report/**', 'dev-dist/**'] },

  // Browser-targeted app source.
  {
    files: ['src/**/*.{js,jsx}'],
    ignores: ['src/**/*.test.{js,jsx}'],
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'module',
      globals: { ...globals.browser },
      parserOptions: { ecmaFeatures: { jsx: true } },
    },
    plugins: { react, 'react-hooks': reactHooks, 'react-refresh': reactRefresh },
    settings: { react: { version: 'detect' } },
    rules: {
      ...js.configs.recommended.rules,
      ...react.configs.recommended.rules,
      ...reactHooks.configs.recommended.rules,
      // React 17+ automatic JSX runtime (@vitejs/plugin-react) -- React
      // doesn't need to be in scope or imported just to use JSX.
      'react/react-in-jsx-scope': 'off',
      'react/jsx-uses-react': 'off',
      // This codebase's own established, deliberate convention throughout
      // (confirmed by reading it, not assumed) -- PropTypes are not used
      // anywhere; enabling this would flag every single component.
      'react/prop-types': 'off',
      'react-refresh/only-export-components': ['warn', { allowConstantExport: true }],
    },
  },

  // Jest/RTL component tests -- same browser globals, plus Jest's.
  {
    files: ['src/**/*.test.{js,jsx}'],
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'module',
      globals: { ...globals.browser, ...globals.jest },
      parserOptions: { ecmaFeatures: { jsx: true } },
    },
    plugins: { react, 'react-hooks': reactHooks },
    settings: { react: { version: 'detect' } },
    rules: {
      ...js.configs.recommended.rules,
      ...react.configs.recommended.rules,
      ...reactHooks.configs.recommended.rules,
      'react/react-in-jsx-scope': 'off',
      'react/jsx-uses-react': 'off',
      'react/prop-types': 'off',
    },
  },

  // Playwright E2E specs -- real Node process (process.env, node:fs, etc.)
  // for the test body itself, but also real browser globals: callbacks
  // passed to page.evaluate()/page.addInitScript() run inside the actual
  // browser page, not Node, and legitimately reference window/localStorage/
  // document there (confirmed real, not a bug -- e.g. login.spec.js's own
  // page.evaluate(() => window...)). ESM; Playwright's own `test`/`expect`
  // are imported, not injected as globals.
  {
    files: ['tests/e2e/**/*.js'],
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'module',
      globals: { ...globals.node, ...globals.browser },
    },
    rules: { ...js.configs.recommended.rules },
  },

  // Jest integration tests -- CommonJS, real Node process, Jest globals
  // used bare (describe/it/expect) without importing them, same as every
  // other *.test.cjs file in this suite.
  {
    files: ['tests/integration/**/*.cjs'],
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'commonjs',
      globals: { ...globals.node, ...globals.jest },
    },
    rules: { ...js.configs.recommended.rules },
  },

  // Root-level tooling config files (jest.config.cjs, playwright.config.js,
  // vite.config.js, etc.) -- real Node process, CommonJS where the
  // extension says so.
  {
    files: ['*.cjs'],
    languageOptions: { ecmaVersion: 'latest', sourceType: 'commonjs', globals: { ...globals.node } },
    rules: { ...js.configs.recommended.rules },
  },
  {
    files: ['*.js'],
    ignores: ['src/**', 'tests/**'],
    languageOptions: { ecmaVersion: 'latest', sourceType: 'module', globals: { ...globals.node } },
    rules: { ...js.configs.recommended.rules },
  },

  // Prettier last -- disables any ESLint stylistic rule that would
  // conflict with it, then reports Prettier's own diffs as lint errors.
  prettierRecommended,
]
