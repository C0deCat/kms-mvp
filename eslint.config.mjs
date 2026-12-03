import tseslint from 'typescript-eslint';
import jsxA11y from 'eslint-plugin-jsx-a11y';

export default [
  {
    files: ['packages/ui/**/*.{ts,tsx}'],
    ignores: ['packages/ui/dist/**'],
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
