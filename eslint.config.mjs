import tseslint from 'typescript-eslint';
import jsxA11y from 'eslint-plugin-jsx-a11y';

export default [
  { ignores: ['apps/web/public/mockServiceWorker.js', 'apps/web/public/kms-mock-worker.js', 'apps/web/dist/**', 'packages/ui/dist/**'] },
  {
    files: [
      'packages/{ui,contracts}/**/*.{ts,tsx}',
      'apps/web/**/*.{ts,tsx}',
      'tests/e2e/**/*.{ts,tsx}',
    ],
    ignores: ['packages/ui/dist/**', 'apps/web/dist/**'],
    languageOptions: { parser: tseslint.parser },
    plugins: {
      '@typescript-eslint': tseslint.plugin,
      'jsx-a11y': jsxA11y,
    },
    rules: {
      'no-unreachable': 'error',
      'no-unsafe-optional-chaining': 'error',
      'valid-typeof': 'error',
      '@typescript-eslint/no-explicit-any': 'error',
      'jsx-a11y/aria-props': 'error',
      'jsx-a11y/aria-proptypes': 'error',
      'jsx-a11y/no-aria-hidden-on-focusable': 'error',
    },
  },
];
