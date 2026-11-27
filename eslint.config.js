// @ts-check
const { defineConfig } = require('eslint/config');
const { FlatCompat } = require('@eslint/eslintrc');
const js = require('@eslint/js');
const globals = require('globals');
const tseslint = require('typescript-eslint');
const prettierRecommended = require('eslint-plugin-prettier/recommended');

// airbnb-base and eslint-plugin-import still ship eslintrc-style configs only.
const compat = new FlatCompat({ baseDirectory: __dirname });

module.exports = defineConfig(
  // Lint TypeScript only, like the former `eslint . --ext .ts`.
  { ignores: ['node_modules/', 'dist/', 'coverage/', '**/*.js'] },
  compat.extends('airbnb-base'),
  js.configs.recommended,
  tseslint.configs.recommended,
  compat.extends(
    'plugin:import/errors',
    'plugin:import/warnings',
    'plugin:import/typescript'
  ),
  prettierRecommended,
  {
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'module',
      globals: { ...globals.browser, ...globals.node }
    },
    rules: {
      'import/extensions': 0,
      'class-methods-use-this': 0,
      '@typescript-eslint/no-explicit-any': 0,
      'no-restricted-syntax': 0
    }
  }
);
