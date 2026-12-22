import tsParser from '@typescript-eslint/parser';
import globals from 'globals';
import js from '@eslint/js';

export default [
  js.configs.recommended,
  {
    ignores: [
      '**/node_modules',
      '**/coverage',
      '**/dist',
      '**/jest.config.ts',
      'scripts/bin/scaffold/template/**/*',
      '**/.prettierrc.js',
      '**/README.md',
      '**/babel.config.js',
    ],
  },
  {
    languageOptions: {
      globals: {
        ...globals.browser,
        ...globals.node,
        ...globals.jest,
      },

      parser: tsParser,
      ecmaVersion: 12,
      sourceType: 'module',
    },

    files: ['**/*.ts', '**/*.tsx'],

    rules: {
      'no-undef': 0,
      'no-alert': 'off',
      'no-dupe-class-members': 'off',
      'no-underscore-dangle': 'off',
      'no-useless-constructor': 'off',
      'no-unused-vars': 'off',
      'no-redeclare': 'off',
      'class-methods-use-this': 'off',
    },
  },
];
