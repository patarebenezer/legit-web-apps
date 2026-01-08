module.exports = {
  root: true,
  parser: '@typescript-eslint/parser',
  plugins: ['@typescript-eslint'],
  extends: [
    'plugin:react-hooks/recommended',
    'plugin:@typescript-eslint/recommended'
  ],
  overrides: [
    {
      files: ['*.ts', '*.tsx'],
      rules: {
        'no-shadow': 'off',
        'no-undef': 'off',
        '@typescript-eslint/no-shadow': ['error'],
        'object-curly-spacing': ['error', 'always', { objectsInObjects: true }],
        'no-duplicate-imports': 'error',
        'no-console': 'error',
        'no-trailing-spaces': 'error',
        'comma-style': ['error', 'last'],
        'no-extra-semi': 'off',
        '@typescript-eslint/no-extra-semi': 'off',
        '@typescript-eslint/no-unused-vars': [
          'error',
          { vars: 'all', args: 'after-used', ignoreRestSiblings: false }
        ],
        semi: 'off',
        '@typescript-eslint/semi': 'error',
        indent: ['error', 2, { ignoredNodes: ['ConditionalExpression'] }],
        'comma-dangle': [
          'error',
          {
            arrays: 'never',
            objects: 'never',
            imports: 'never',
            exports: 'never',
            functions: 'ignore'
          }
        ],
        'max-len': 'off',
        // 'prettier/prettier': [
        //   'error',
        //   {
        //     printWidth: 80
        //   }
        // ],
        'quote-props': ['error', 'as-needed', { keywords: true }],
        quotes: ['error', 'single'],
        'react-hooks/rules-of-hooks': 'error',
        'react-hooks/exhaustive-deps': 'warn',
        '@typescript-eslint/no-explicit-any': 'warn',
        '@typescript-eslint/ban-ts-comment': 'off'
      }
    }
  ]
};
