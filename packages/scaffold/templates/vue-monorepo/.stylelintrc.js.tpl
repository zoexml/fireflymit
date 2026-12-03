export default {
  root: true,
  extends: [
    'stylelint-config-standard',
    'stylelint-config-recommended-vue',
    'stylelint-config-recess-order',
    'stylelint-config-standard-scss',
  ],
  overrides: [
    {
      files: ['**/*.(scss|css|vue|html)'],
      customSyntax: 'postcss-scss',
    },
    {
      files: ['**/*.(vue|html)'],
      customSyntax: 'postcss-html',
    },
  ],
  rules: {
    'selector-class-pattern': null,
    'no-descending-specificity': null,
    'no-invalid-double-slash-comments': null,
    'at-rule-no-unknown': null,
    'scss/at-rule-no-unknown': true,
    'function-no-unknown': null,
    'scss/function-no-unknown': [
      true,
      {
        ignoreFunctions: ['mix', 'lighten', 'darken', 'rgba', 'v-bind'],
      },
    ],
    'selector-pseudo-class-no-unknown': [
      true,
      {
        ignorePseudoClasses: ['global', 'export', 'deep', 'v-deep'],
      },
    ],
    'scss/no-global-function-names': null,
    'property-no-unknown': [
      true,
      {
        ignoreProperties: ['//'],
        ignoreSelectors: [':export', ':import'],
      },
    ],
    'no-empty-source': null,
  },
  allowEmptyInput: true,
  ignoreFiles: ['**/dist/**', '**/.vitepress/dist/**', '**/public/**', '**/__tests__/**'],
}