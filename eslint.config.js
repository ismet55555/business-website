// @ts-check
/**
 * ESLint flat config.
 * - JavaScript and TypeScript recommended rules
 * - Astro rules, including accessibility (jsx-a11y) checks for .astro files
 * - Prettier last, to turn off rules that clash with formatting
 */
import js from '@eslint/js'
import prettier from 'eslint-config-prettier'
import astro from 'eslint-plugin-astro'
import globals from 'globals'
import tseslint from 'typescript-eslint'
import { defineConfig } from 'eslint/config'

export default defineConfig(
  { ignores: ['dist/', '.astro/', 'node_modules/'] },
  js.configs.recommended,
  tseslint.configs.recommended,
  ...astro.configs.recommended,
  ...astro.configs['jsx-a11y-recommended'],
  {
    languageOptions: {
      globals: { ...globals.browser, ...globals.node }
    },
    rules: {
      '@typescript-eslint/no-unused-vars': [
        'warn',
        { varsIgnorePattern: '^Props$', ignoreRestSiblings: true }
      ]
    }
  },
  prettier
)
