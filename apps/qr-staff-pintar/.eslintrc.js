module.exports = {
  root: true,
  parser: '@typescript-eslint/parser',
  plugins: ['@typescript-eslint'],
  extends: [
    'next/core-web-vitals',
    'plugin:react/recommended',
    // 'plugin:prettier/recommended'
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
        '@typescript-eslint/no-unused-vars': [
          'error',
          { vars: 'all', args: 'after-used', ignoreRestSiblings: false }
        ],
        semi: 'off',
        'max-len': 'off',
        // 'prettier/prettier': [
        //   'error',
        //   {
        //     printWidth: 80
        //   }
        // ],
        'quote-props': ['error', 'as-needed', { keywords: true }],
        quotes: ['error', 'single'],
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
        ]
      }
    }
  ]
};
